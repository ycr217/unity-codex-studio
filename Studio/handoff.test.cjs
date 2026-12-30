// Synthetic handoffs only. Never open a real chat or change the checkout.
'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {spawnSync}=require('node:child_process')
const flow=require('./workflow.cjs')
const {render}=require('../brief/render.cjs')
const date='2026-01-12'
const brief={name:'Example',stage:2,date,version:'未构建',mode:'单人',goal:'Test one choice',
  summary:'Draft only',next:'Review the draft',areas:[]}
const index='PROJECT.md',source='brief/brief.json',page='brief/Brief.html'
const readRepo=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8')
function rows(lang=''){
  const examples=[...readRepo('brief/README'+lang+'.md').matchAll(/```json\r?\n([^`]+)```/g)]
  return examples.map(x=>JSON.parse(x[1]).areas).find(a=>a?.length===2)
}

function fixture(t,id='T4',topic='Economy'){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'studio-handoff-'))
  t.after(()=>{
    if(path.dirname(root)===os.tmpdir()&&path.basename(root).startsWith('studio-handoff-'))
      fs.rmSync(root,{recursive:true,force:true})
  })
  const read=f=>fs.readFileSync(path.join(root,f),'utf8')
  const write=(f,s)=>{
    fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true})
    fs.writeFileSync(path.join(root,f),s)
  }
  const change=(f,before,after)=>{
    const text=read(f)
    assert.ok(text.includes(before),before)
    write(f,text.replace(before,after))
  }
  for(const f of ['Studio/memory.cjs','Studio/workflow.cjs','Studio/catalog.json','brief/render.cjs'])write(f,readRepo(f))
  function run(code,...args){
    const res=spawnSync(process.execPath,['Studio/memory.cjs',...args],{cwd:root,encoding:'utf8',windowsHide:true})
    assert.equal(res.status,code,args.join(' ')+' '+res.stdout+res.stderr)
    return res.stdout
  }
  function check(code,...args){return JSON.parse(run(code,'handoff',id,...args))}
  const draft='Docs/Proposals/'+topic+'-v0.1.md',task=flow.resolve(id).path
  write(index,`Stage: 2
Track: standard
Scale: -
Revision: M1
Version: 未构建
Review: -
Also: -
Assessment: unassessed
Active: -
Pending: -
Latest: -
Writing: -

## Current
Pending

## Stage history
- 2026-01-11 | 1 | G1 | accepted | Example producer approved one turn | Design only
`)
  for(const [ref,revision] of [['gdd','G1'],['map','M1']]){
    write(flow.resolve(ref).path,flow.draft({revision},ref,date).replaceAll('TODO','One turn consumes one token.'))
  }
  run(0,'open',id)
  write(task,read(task).replace('Scope: TODO','Scope: R1 · '+draft).replace('Owner: TODO','Owner: Lead + '+topic)
    .replace('Baseline: TODO','Baseline: G1 / M1').replaceAll('TODO','Synthetic '+topic+' review'))
  write(source,JSON.stringify(brief))
  run(0,'finish')
  return {id,task,read,write,change,root,draft,run,check}
}

test('independent prompts and delegated text-only instructions preserve both read-only presets',()=>{
  for(const role of ['systems_designer','game_designer']){
    const preset=readRepo('.codex/agents/'+role+'.toml')
    assert.match(preset,/Read only\. Do not modify files\./)
    assert.match(preset,/Never delegate, edit shared records/)
  }
  for(const lang of ['', '.zh-CN']){
    const team=readRepo('Team'+lang+'.md')
    const prompts=[...team.matchAll(/```text\r?\n([^`]+)```/g)].map(m=>m[1])
    const [author,review]=prompts.filter(p=>p.includes('02-01'))
    for(const p of [author,review])for(const term of ['T4','G1','M1','R1','Writing','Docs/Handoffs/T4.md'])assert.ok(p.includes(term))
    assert.match(author,/Docs\/Proposals\/Economy-v0\.1\.md/)
    assert.match(author,/no submission|尚未交稿/)
    assert.match(review,/No writable paths|可写路径为空/)
    assert.doesNotMatch(review,/Docs\/Proposals\//)
    assert.match(team,/Loop-v0\.1\.md/)
  }
})

test('render the two published examples, self-authorship, reviewer and legacy owner-only attribution',t=>{
  const input=JSON.parse(fixture(t).read(source))
  for(const lang of ['', '.zh-CN']){
    const areas=rows(lang)
    const html=render({...input,areas})
    for(const a of areas)for(const key of ['owner','area','done','evidence','gap'])assert.ok(html.includes(a[key]),a[key])
    assert.notEqual(areas[0].owner,areas[1].owner)
  }
  for(const row of [
    {area:'Design',owner:'Lead',state:'进行中',done:'Self-review',next:'Test'},
    {area:'Review',owner:'systems_designer',state:'进行中',done:'Text only',next:'Lead checks calculations'},
  ]){
    const html=render({...input,areas:[row]})
    assert.ok(html.includes(row.owner)&&html.includes(row.done))
    assert.ok(!html.includes('Economy-v0.1')&&!html.includes('data-zh="已验收"'))
  }
})

test('parallel edits are compared by content and never write, take over or revive old paths',t=>{
  const {check,run,read,write,change,root,draft,task}=fixture(t)
  const {stamp}=check(0,draft)
  assert.equal(check(0,draft,stamp).action,'unchanged')
  change(index,'Pending\n\n##','Unrelated wording\n\n##')
  const editorial=check(2,draft,stamp)
  assert.equal(editorial.action,'recheck')
  // The lead compared the wording and confirmed that it changes no terms.
  assert.equal(check(0,draft,editorial.stamp).action,'unchanged')
  const map=flow.resolve('map').path
  change(map,'one token','two tokens')
  assert.equal(check(2,draft,editorial.stamp).changed,true)
  change(task,'R1','R2 · discussion only')
  assert.equal(check(2,draft,editorial.stamp).action,'recheck')
  change(index,'Writing: -','Writing: T4')
  const busy=read(index)
  assert.equal(check(2,draft,stamp).reason,'writing')
  assert.equal(read(index),busy)
  // Simulate the original writer saving a revised destination.
  change(task,draft,draft+'.bak')
  change(index,'Writing: T4','Writing: -')
  assert.equal(check(2,draft,stamp).reason,'check-scope')
  change(task,draft+'.bak','Docs/Proposals/New.md')
  assert.equal(check(2,draft,stamp).reason,'check-scope')
  assert.ok(!fs.existsSync(path.join(root,draft)))
  const next='Docs/Proposals/New.md'
  assert.equal(check(2,next,stamp).action,'recheck')
  write(next,'Original text')
  assert.equal(check(2,next).action,'compare-existing')
  assert.equal(read(next),'Original text')
  run(1,'handoff','T4','Docs/Proposals/../Design/GDD.md')
  assert.equal(read(index).match(/^Writing: (.*)$/m)[1],'-')
})
test('a missing, superseded or concurrently edited decision blocks the draft',t=>{
  const {check,draft,change,task,write}=fixture(t)
  change(task,'Decisions: -','Decisions: D01')
  assert.equal(check(2,draft).reason,'missing-source')
  const decision=flow.resolve('D01').path
  write(decision,'ID: D01\nState: accepted\nChoice: no refunds\n')
  const {stamp}=check(0,draft)
  change(decision,'no refunds','one refund')
  assert.equal(check(2,draft,stamp).action,'recheck')
  change(decision,'accepted','superseded')
  assert.equal(check(2,draft,stamp).reason,'check-decision')
  change(index,'Writing: -','Writing: D01')
  assert.equal(check(2,draft,stamp).reason,'writing')
})

for(const [id,lane,topic] of [['T4','02-01','Economy'],['T5','02-02','Loop']]){
  test(id+' isolated lead checkpoints from assignment to review, no stage sign-off',t=>{
    const {read,write,change,run,draft,task,check,root}=fixture(t,id,topic)
    const author='Independent '+topic+' author'
    const planned={area:lane+' · '+topic,owner:author,state:'待开始',done:'Prompt ready',
      gap:'尚未收到启动确认',evidence:'',next:'Relay receipt'}
    const b=JSON.parse(read(source))
    b.areas=[{...rows()[0],evidence:id+' · '+lane+' · R1'},planned]
    let current='Pending'
    function save(state,done,evidence,gap,next){
      run(0,'open',id)
      change(index,'\n'+current+'\n','\n'+done+'\n')
      current=done
      write(task,read(task).replace(/^State: .*/m,'State: '+(state==='待验收'?'review':state==='受阻'?'blocked':'active'))+
        '- '+date+' · '+lane+' · '+done+' · '+evidence+'\n')
      Object.assign(planned,{state,done,evidence,gap,next})
      write(source,JSON.stringify(b))
      run(0,'finish')
      run(0,'check')
      const json=JSON.parse(read(source)),html=read(page)
      assert.ok(read(index).includes('## Current\n'+done)&&read(task).includes(done))
      assert.equal(json.areas.length,2)
      assert.equal(json.areas[1].owner,author)
      assert.equal(json.areas[1].state,state)
      for(const fact of [done,gap,next,evidence,author,'data-zh="'+state+'"'])assert.ok(html.includes(fact),fact)
      assert.equal(json.stage,2)
      assert.ok(!json.reviews.some(r=>r.n===2))
      assert.equal(json.workflow.signed,'尚无本轮签收')
    }
    save(planned.state,planned.done,'',planned.gap,planned.next)
    assert.ok(!fs.existsSync(path.join(root,draft)))
    const start=check(0,draft)
    const receipt=date+' · '+id+' / '+lane+' · G1 / M1 / R1'
    // The lead verifies a relayed start against the existing row. The CLI never infers it.
    function relay(){
      if(planned.state==='待开始')save('进行中','已开始讨论，尚未交稿',receipt,'Draft pending','Submit '+draft)
    }
    relay()
    const once=read(page)
    relay()
    assert.equal(read(page),once)
    assert.equal(check(2,draft,start.stamp).action,'recheck')
    save('受阻','Paused by author',receipt,'Awaiting clarification','Lead confirms scope')
    assert.equal(check(2,draft).reason,'inactive')
    save('进行中','Scope confirmed',receipt,'No delivery yet','Submit '+draft)
    assert.equal(check(0,draft).action,'snapshot')
    write(draft,'G0 / M1 / R1 · old draft')
    save('待验收','Submitted for lead review',draft,'Baseline unchecked','Compare G1')
    assert.match(read(draft),/G0/)
    save('进行中','Returned for revision',draft,'G0 differs from G1','Return corrected text')
    assert.equal(check(2,draft).action,'compare-existing')
    const correction='G1 / M1 / R1 · '+topic+' · one token per turn, refund undecided'
    assert.ok(correction.startsWith('G1 / M1 / R1')&&read(flow.resolve('map').path).includes('one token'))
    save('待验收','Lead reviewed corrected text',id+' · '+correction,'Producer decision pending','Stop at review')
    const reviewed=read(page)
    relay()
    assert.equal(read(page),reviewed)
    assert.match(read(draft),/G0/)
  })
}
