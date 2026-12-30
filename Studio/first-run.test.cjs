'use strict'
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {run,pythonInfo}=require('./first-run.cjs')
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

// Exercise Windows selection on every platform without executing the fixtures.
function windows(t){
 const {root,put}=fixture(t)
 const bin=path.join(root,'tools/node/bin'),bundled=path.join(root,'tools/python/python.exe')
 const env={PATH:bin},calls=[]
 const probe=(stdout='Python 3.11.0\n',status=0)=>pythonInfo(env,{windows:true,verify:true,
   spawn(file,args,options){
     calls.push(file)
     assert.deepEqual(args,['-I','-S','-B','--version'])
     assert.ok(options.timeout>0&&!options.shell)
     return {stdout,status}
   }})
 put('tools/node/bin/node.exe')
 return {root,put,env,calls,bundled,probe}
}
test('bundled Python is independent of PATH and needs an explicit version check',t=>{
 const {env,put,bundled,probe,calls,root}=windows(t)
 put('tools/python/python.exe')
 const info=pythonInfo(env,{windows:true,spawn:()=>assert.fail('unexpected launch')})
 assert.equal(info.pythonOnPath,false)
 assert.deepEqual(info.bridgePython,{source:'bundled',candidate:'file',status:'unverified',version:null})
 assert.deepEqual(probe().bridgePython,{...info.bridgePython,status:'compatible',version:'3.11.0'})
 assert.deepEqual(calls,[bundled])
 assert.equal(info.artStudio,'not-checked')
 assert.ok(!JSON.stringify(info).includes(path.basename(root)))
})
test('explicit interpreter wins, even when invalid, without silent fallback',t=>{
 const {env,root,put,probe,calls}=windows(t)
 put('tools/python/python.exe');put('tools/node/bin/python.exe')
 env.PROP_PYTHON=path.join(root,'custom tools/python.exe')
 assert.equal(probe().bridgePython.status,'missing')
 put('custom tools/python.exe')
 assert.deepEqual(probe('Python 3.12.16\r\n').bridgePython,
   {source:'PROP_PYTHON',candidate:'file',version:'3.12.16',status:'compatible'})
 assert.deepEqual(calls,[env.PROP_PYTHON])
})
test('Store alias alone is a PATH hint, never launched or counted as verified',t=>{
 const {env,root,put,probe,calls}=windows(t)
 put('WindowsApps/python.exe');env.PATH=path.join(root,'WindowsApps')
 const result=probe()
 assert.equal(result.pythonOnPath,true)
 assert.equal(result.bridgePython.candidate,'alias')
 assert.equal(result.bridgePython.status,'unverified')
 assert.deepEqual(calls,[])
})
test('old, failed and unrecognized interpreters are not interchangeable',t=>{
 const {put,probe}=windows(t)
 put('tools/node/bin/python.exe')
 assert.deepEqual(probe('Python 3.10.12').bridgePython,
   {source:'PATH',candidate:'file',version:'3.10.12',status:'too-old'})
 for(const info of [probe('no version'),probe('Python 3.12.0',1),probe(null,null)]){
   assert.equal(info.bridgePython.status,'unverified')
   assert.equal(info.bridgePython.version,null)
 }
})
test('no candidate, and a py-only PATH that art.ps1 does not use',t=>{
 const {put,calls,probe}=windows(t)
 assert.deepEqual(probe(),{pythonOnPath:false,bridgePython:{
   source:'PATH',candidate:'missing',status:'missing',version:null},artStudio:'not-checked'})
 put('tools/node/bin/py.exe')
 assert.equal(probe().pythonOnPath,true)
 assert.equal(probe().bridgePython.candidate,'missing')
 assert.deepEqual(calls,[])
})
