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
function run(root,{apply=false,env=process.env,roots=editorRoots(env),unity=null,details=false}={}){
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
    gitCheckout:!!stat(join(root,'.git')),pythonOnPath:!!which(['python3','python','py'],env),
    projectConfig:!!stat(join(root,'.codex/config.toml')),skill:!!stat(join(root,'.agents/skills/unity-studio-workflow/SKILL.md')),
    roleFiles:count,unity:unityState,projects,editors:found.map(x=>x.version),editorLaunched:false}
  const identity=crypto.createHash('sha256').update(JSON.stringify([root,process.platform,os.hostname(),result,found])).digest('hex')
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
module.exports={run,editors}
if(require.main===module){
  try{
    const args=process.argv.slice(2),opt={}
    while(args.length){
      const arg=args.shift()
      if(arg==='--apply')opt.apply=true
      else if(arg==='--details')opt.details=true
      else if(arg==='--unity'&&args.length)opt.unity=args.shift()
      else if(arg==='--hub'&&args.length)opt.roots=[...editorRoots(process.env),resolve(args.shift())]
      else throw Error('Use node Studio/first-run.cjs [--apply] [--details] [--unity Game] [--hub <editor-parent>]')
    }
    console.log(JSON.stringify(run(resolve(__dirname,'..'),opt),null,2))
  }catch(e){console.error(e.message);process.exitCode=1}
}
