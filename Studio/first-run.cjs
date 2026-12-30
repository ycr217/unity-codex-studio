#!/usr/bin/env node
// V1.4. Read only unless --apply. Never starts an editor, hook, provider or installer.
'use strict'
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto'), os=require('node:os')
const {join,resolve}=path
const version='1.4'
function stat(f){try{return fs.statSync(f)}catch{return null}}
function read(f){return stat(f)?.isFile()?fs.readFileSync(f,'utf8'):''}
function which(names,env){
  for(const dir of (env.PATH||'').split(path.delimiter)){
    if(!path.isAbsolute(dir))continue
    for(const name of names){
      const f=join(dir,name+(process.platform==='win32'?'.exe':''))
      if(stat(f)?.isFile())return name
    }
  }
  return null
}
// Match art.ps1 on Windows. A Store alias may be a broken reparse point.
// Never start it, run a shell or read the Studio registration here.
function pythonInfo(env,{windows=process.platform==='win32',verify=false,
  spawn=require('node:child_process').spawnSync}={}){
  const dirs=(env.PATH||env.Path||'').split(path.delimiter).filter(path.isAbsolute)
  function inspect(file){
    try{
      const item=fs.lstatSync(file)
      if(windows&&/^WindowsApps$/i.test(path.basename(path.dirname(file))))return {file,kind:'alias'}
      if(item.isFile()||fs.statSync(file).isFile())return {file,kind:'file'}
    }catch(e){if(e.code!=='ENOENT'&&e.code!=='ENOTDIR')return {kind:'unknown'}}
    return null
  }
  function find(name){
    const exe=windows&&!/\.exe$/i.test(name)?name+'.exe':name
    for(const dir of dirs){
      const item=inspect(join(dir,exe))
      if(item)return item
    }
    return null
  }
  const python=find('python'),python3=find('python3'),py=find('py')
  const pythonOnPath=[python,python3,py].some(item=>!!item?.file)
  let candidate=windows?python:python3||python,source='PATH'
  if(windows){
    if(env.PROP_PYTHON){
      source='PROP_PYTHON'
      const value=env.PROP_PYTHON
      candidate=path.isAbsolute(value)?inspect(value):/[/\\:]/.test(value)?{kind:'unknown'}:find(value)
    }else{
      const node=find('node')
      const bundled=node?.file&&inspect(resolve(node.file,'../../../python/python.exe'))
      if(bundled){candidate=bundled;source='bundled'}
      else if(node?.kind==='unknown'){candidate={kind:'unknown'};source='bundled'}
    }
  }
  const bridgePython={source,candidate:candidate?.kind||'missing',version:null,status:'unverified'}
  if(!candidate)bridgePython.status='missing'
  if(verify&&candidate?.kind==='file'){
    const result=spawn(candidate.file,['-I','-S','-B','--version'],
      {encoding:'utf8',timeout:3000,windowsHide:true,maxBuffer:4096})
    const match=/^Python ((\d+)\.(\d+)\.\d+)\s*$/.exec(result.stdout)
    if(result.status===0&&match){
      bridgePython.version=match[1]
      bridgePython.status=+match[2]>3||(+match[2]===3&&+match[3]>=11)?'compatible':'too-old'
    }
  }
  return {pythonOnPath,bridgePython,artStudio:'not-checked'}
}
function editorRoots(env){
  return [env.ProgramFiles&&join(env.ProgramFiles,'Unity/Hub/Editor'),'/Applications/Unity/Hub/Editor',
    join(os.homedir(),'Unity/Hub/Editor')].filter(p=>p&&path.isAbsolute(p))
}
function editors(roots){
  const out=new Map()
  for(const root of roots){
    let folders=[]
    try{folders=fs.readdirSync(root)}catch{continue}
    for(const name of folders){
      if(!/^\d+\.\d+\.\d+[a-z]\d+[\w.-]*$/i.test(name))continue
      for(const suffix of ['Editor/Unity.exe','Editor/Unity','Unity.app/Contents/MacOS/Unity']){
        const p=join(root,name,suffix)
        if(stat(p)?.isFile())out.set(p,name)
      }
    }
  }
  return [...out.entries()].map(([file,version])=>({file,version}))
}
function safeFile(p){
  try{
    const s=fs.lstatSync(p)
    if(s.isSymbolicLink()||(!s.isFile()&&!s.isDirectory()))throw Error('Unexpected local state path')
  }catch(e){if(e.code!=='ENOENT')throw e}
}
function run(root,{apply=false,env=process.env,roots=editorRoots(env),unity=null,details=false,checkPython=false}={}){
  for(const f of ['AGENTS.md','PROJECT.md','Studio/catalog.json','Studio/memory.cjs','brief/Brief.html']){
    if(!stat(join(root,f))?.isFile())throw Error('Incomplete game template. Check the project root and restore '+f)
  }
  const dirs=unity?[resolve(root,unity)]:[join(root,'Game'),root]
  if(unity && !(dirs[0]===root||dirs[0].startsWith(root+path.sep)))throw Error('Choose a Unity root inside this project')
  const projects=dirs.filter(d=>['Assets','ProjectSettings','Packages/manifest.json'].some(f=>stat(join(d,f)))).map(d=>{
    const expected=read(join(d,'ProjectSettings/ProjectVersion.txt')).match(/m_EditorVersion:\s*(\S+)/)?.[1]||null
    return {root:path.relative(root,d)||'.',expected,complete:!!(expected&&stat(join(d,'Assets'))?.isDirectory()&&stat(join(d,'Packages/manifest.json'))?.isFile())}
  })
  const found=editors(roots)
  const unityState=!projects.length?(unity?'missing':'design-only'):projects.length>1?'choose-root':!projects[0].complete?'incomplete':
    found.some(e=>e.version===projects[0].expected)?'matching-editor-found':'check-editor-version'
  const roles=join(root,'.codex/agents')
  const count=stat(roles)?.isDirectory()?fs.readdirSync(roles).filter(s=>s.endsWith('.toml')).length:0
  const result={release:version,design:'available',node:process.version,gitOnPath:!!which(['git'],env),
    gitCheckout:!!stat(join(root,'.git')),...pythonInfo(env,{verify:checkPython}),
    projectConfig:!!stat(join(root,'.codex/config.toml')),skill:!!stat(join(root,'.agents/skills/unity-studio-workflow/SKILL.md')),
    roleFiles:count,unity:unityState,projects,editors:found.map(x=>x.version),editorLaunched:false}
  // A one-off version check must not invalidate the next ordinary setup check.
  const profile={...result,bridgePython:{source:result.bridgePython.source,candidate:result.bridgePython.candidate}}
  const identity=crypto.createHash('sha256').update(JSON.stringify([root,process.platform,os.hostname(),profile,found])).digest('hex')
  const dir=join(root,'.studio-local'),file=join(dir,'first-run.json')
  safeFile(dir);safeFile(file)
  let cached=null
  if(stat(file)){
    cached=JSON.parse(read(file))
    if(cached?.kind!=='studio-game-setup')throw Error('Unrecognized local setup record. Preserve it for inspection.')
  }
  const changed=cached?.identity!==identity
  if(apply&&changed){
    if(!read(join(root,'.gitignore')).split(/\r?\n/).includes('/.studio-local/'))throw Error('Restore the /.studio-local/ ignore rule first')
    fs.mkdirSync(dir,{recursive:true})
    const tmp=file+'.'+crypto.randomUUID()+'.tmp'
    fs.writeFileSync(tmp,JSON.stringify({kind:'studio-game-setup',release:version,identity},null,2)+'\n',{flag:'wx',mode:0o600})
    try{fs.renameSync(tmp,file)}catch(e){fs.unlinkSync(tmp);throw e}
  }
  return {...result,setup:changed?(apply?'saved':'pending'):'current',...(details?{candidates:found}:{})}
}
module.exports={run,editors,pythonInfo}
if(require.main===module){
  try{
    const args=process.argv.slice(2),opt={}
    while(args.length){
      const arg=args.shift()
      if(arg==='--apply')opt.apply=true
      else if(arg==='--check-python')opt.checkPython=true
      else if(arg==='--details')opt.details=true
      else if(arg==='--unity'&&args.length)opt.unity=args.shift()
      else if(arg==='--hub'&&args.length)opt.roots=[...editorRoots(process.env),resolve(args.shift())]
      else throw Error('Use node Studio/first-run.cjs [--apply] [--check-python] [--details] [--unity Game] [--hub <editor-parent>]')
    }
    console.log(JSON.stringify(run(resolve(__dirname,'..'),opt),null,2))
  }catch(e){console.error(e.message);process.exitCode=1}
}
