'use strict'
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {run}=require('./first-run.cjs')
function fixture(t){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'game 测试-'))
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}))
 const put=(name,data='')=>{
   const file=path.join(root,name)
   fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data)
 }
 for(const f of ['PROJECT.md','AGENTS.md','Studio/catalog.json','Studio/memory.cjs','brief/Brief.html'])put(f)
 put('.gitignore','/.studio-local/\n')
 return {put,root,check:(options={})=>run(root,{env:{},roots:[path.join(root,'Hub')],...options})}
}
test('blank project, no dependencies, dry run and idempotent profile',t=>{
 const {check,root}=fixture(t)
 const a=check()
 assert.equal(a.gitOnPath,false);assert.equal(a.unity,'design-only');assert.equal(a.setup,'pending')
 assert.deepEqual(fs.readdirSync(root).filter(f=>f==='.studio-local'||f==='Game'),[])
 assert.equal(check({apply:true}).setup,'saved')
 assert.equal(check({apply:true}).setup,'current')
})
test('version, alternate root, ambiguity and incomplete editor state',t=>{
 const {put,check}=fixture(t)
 put('Game/Assets/test')
 assert.equal(check().unity,'incomplete')
 put('Game/Packages/manifest.json','{}');put('Game/ProjectSettings/ProjectVersion.txt','m_EditorVersion: 6000.1.2f1')
 put('Hub/6000.1.1f1/Editor/Unity.exe')
 assert.equal(check().unity,'check-editor-version')
 put('Hub/6000.1.2f1/Editor/Unity.exe')
 assert.equal(check().unity,'matching-editor-found')
 put('Assets/test'); assert.equal(check().unity,'choose-root')
 assert.equal(check({unity:'Game'}).unity,'matching-editor-found')
 assert.throws(()=>check({unity:'..'}))
})
test('preserve unexpected state, no writes if ignore rule missing',t=>{
 const {put,check}=fixture(t)
 put('.gitignore','');assert.throws(()=>check({apply:true}),/ignore/)
 put('.studio-local/first-run.json','{}');assert.throws(()=>check({apply:true}),/Unrecognized/)
})
