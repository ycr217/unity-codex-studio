// Pure contract tests for this starter. No project records, network or Unity instance are touched.
'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const flow=require('./workflow.cjs')
const sample=(stage=1,track='minimal')=>({stage,track,review:'-',version:'未构建',revision:'G1',scale:'-',also:[],assessment:'unassessed',src:'## Stage history\n'})
const proof={version:'V1',id:'Q1',note:'Recorded observation',result:'通过'}
const team={mode:'同机多人',multi:{target:4,minimum:2,rounds:2,need:'two roles',people:2,bots:2,tech:proof,human:proof,scale:proof}}
test('seven stages, valid defaults, no undefined goals',()=>{
 assert.equal(flow.stages.length,7)
 for(const s of flow.stages)for(const track of ['minimal','standard']){
  const i=sample(s.stage,track)
  assert.doesNotMatch(flow.plan(i,'单人'),/undefined/)
  for(const ref of [...s.required,...s.standard,...s.alternate])assert.ok(flow.describe(ref))
 }
})
test('minimal combines early checks, standard keeps separate sources',()=>{
 assert.deepEqual(flow.requirements(sample(2),'单人').primary,['gdd'])
 assert.deepEqual(flow.requirements(sample(3),'单人').primary,['baseline'])
 assert.deepEqual(flow.requirements(sample(2,'standard'),'单人').primary,['map'])
 const i={...sample(4,'standard'),review:'slice/S1'}
 assert.deepEqual(flow.requirements(i,'实时联网').primary,['slice/S1'])
 assert.deepEqual(new Set(flow.requirements(i,'实时联网').extras),new Set(['multi','map','arch','roadmap','gdd','baseline']))
 assert.throws(()=>flow.requirements({...i,review:'release/RC1'},'单人'))
})
test('document paths are constrained and aliases resolve',()=>{
 for(const name of ['T','T1','task','handoff'])assert.equal(flow.explain(name),flow.explain('task'))
 for(const name of ['D','D01'])assert.equal(flow.explain(name),flow.explain('decision'))
 for(const bad of ['system/..','trial/X\\A','play/CON','art/Extras','slice/C:','release/../A','system/com1','__proto__'])assert.throws(()=>flow.resolve(bad))
})
test('generated Markdown has the declared headings exactly once',()=>{
 for(const [key,spec] of Object.entries(flow.docs)){
  const ref=key+(spec.path.includes('{id}')?'/Test1':'')
  const fields=flow.draft(sample(),ref,'2026-12-29').split('\n').filter(x=>x.startsWith('## ')).map(x=>x.slice(3))
  assert.deepEqual(fields,Object.keys(spec.fields))
 }
})
test('human roles and full scale are separate, simulation cannot replace humans',()=>{
 assert.equal(flow.multiStatus(team,'V1').core,true)
 assert.equal(flow.multiStatus(team,'V1').full,false)
 const changed=delta=>flow.multiStatus({...team,multi:{...team.multi,...delta}},'V1')
 assert.equal(changed({people:1,bots:20}).core,false)
 assert.equal(changed({people:4}).full,true)
 assert.equal(changed({human:{...proof,id:''}}).core,false)
 assert.equal(changed({rounds:0}).core,false)
 assert.equal(flow.multiStatus(team,'V2').full,false)
})
test('invalid dates and ambiguous history are rejected',()=>{
 assert.equal(flow.day('2026-02-29'),false)
 assert.equal(flow.day('2028-02-29'),true)
 assert.throws(()=>flow.history('## Stage history\n- an informal claim'))
 assert.throws(()=>flow.history('## Stage history\n- 2026-12-29 | 1 | G1 | accepted | - | -'))
})
test('saving or passing an assessment does not create a receipt',()=>{
 const i=sample()
 let text=flow.draft(i,'gdd','2026-12-29').replaceAll('TODO','test observation')
 const io={exists:()=>true,read:()=>text,field:(s,k)=>s.split('\n').find(l=>l.startsWith(k+':')).split(': ')[1]}
 const read=()=>flow.audit({i,tasks:[],decisions:[]},{mode:'单人'},io)
 const first=read()
 assert.equal(first.view.result,'未评估')
 i.assessment='ready '+first.fingerprint
 assert.equal(read().view.result,'可送审')
 assert.deepEqual(read().reviews,[])
 text+='\nmaterial change'
 assert.equal(read().view.result,'未评估')
 i.assessment='failed '+read().fingerprint
 assert.equal(read().view.result,'未通过')
})
test('returning to an earlier stage invalidates downstream receipts',()=>{
 const i=sample(5)
 i.src+='- 2026-12-28 | 4 | P1 | accepted | review one | narrow batch\n- 2026-12-29 | 3 | A1 | reopen | revisit | retry\n'
 const state=flow.audit({i,tasks:[],decisions:[]},{mode:'单人'},{exists:()=>false})
 assert(!state.reviews.find(x=>x.n===4))
 assert.equal(state.view.result,'未评估')
})

test('layout checks actual Git exclusions without changing a checkout',t=>{
 const fs=require('node:fs'),os=require('node:os'),path=require('node:path')
 const {spawnSync}=require('node:child_process')
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unity layout '))
 t.after(()=>{if(path.dirname(root)===os.tmpdir()&&path.basename(root).startsWith('unity layout '))fs.rmSync(root,{recursive:true,force:true})})
 const run=(cmd,...args)=>spawnSync(cmd,args,{cwd:root,encoding:'utf8',windowsHide:true,
  env:{...Object.fromEntries(Object.entries(process.env).filter(([k])=>!['GIT_DIR','GIT_WORK_TREE','GIT_INDEX_FILE'].includes(k))),GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:path.join(root,'config-none')}})
 const git=(...args)=>run('git',...args)
 if(git('--version').status!==0){t.skip('requires git');return}
 assert.equal(git('init','-q').status,0)
 fs.mkdirSync(path.join(root,'Studio'))
 fs.copyFileSync(path.join(__dirname,'layout.cjs'),path.join(root,'Studio/layout.cjs'))
 fs.copyFileSync(path.join(__dirname,'../.gitignore'),path.join(root,'.gitignore'))
 function project(rel){
  for(const d of ['Assets','Packages','ProjectSettings'])fs.mkdirSync(path.join(root,rel,d),{recursive:true})
  for(const f of ['Packages/manifest.json','ProjectSettings/ProjectVersion.txt'])fs.writeFileSync(path.join(root,rel,f),'{}')
 }
 function check(...args){return run(process.execPath,'Studio/layout.cjs',...args)}
 assert.equal(check('..').status,1)
 assert.equal(check().status,1)
 project('Game')
 assert.equal(check().status,0,check().stdout)
 project('OtherUnity')
 assert.equal(check('OtherUnity').status,2)
 fs.copyFileSync(path.join(root,'.gitignore'),path.join(root,'OtherUnity/.gitignore'))
 assert.equal(check('OtherUnity').status,0)
 fs.mkdirSync(path.join(root,'Game/Library'))
 fs.writeFileSync(path.join(root,'Game/Library/cache'),'sample')
 assert.equal(git('add','-f','--','Game/Library/cache').status,0)
 assert.equal(check().status,2)
})
