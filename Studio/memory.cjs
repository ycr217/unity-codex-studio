// Unity studio checkpoint tool. Run from the repository root. No packages, network or shell.
'use strict'
const fs=require('node:fs'), path=require('node:path')
const flow=require('./workflow.cjs')
const ROOT=path.resolve(__dirname,'..')
const INDEX='PROJECT.md',BRIEF='brief/brief.json',PAGE='brief/Brief.html'
const T='Docs/Handoffs',D='Docs/Decisions'
const fail=s=>{throw Error(s)}
const ok=(c,s)=>{if(!c)fail(s)}
const isT=id=>/^T[0-9]+$/.test(id), isD=id=>/^D[0-9]+$/.test(id)
const today=()=>{const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const list=xs=>xs.join(', ')||'-'
function split(text,validate){
 if(text==='-')return []
 const a=text.split(',').map(s=>s.trim())
 ok(a.every(validate)&&a.length===new Set(a.map(x=>x.toLowerCase())).size,'引用列表无效或重复 '+text)
 return a
}
const field=(s,k)=>{const a=s.split(/\r?\n/).filter(l=>l.startsWith(k+':'))
 ok(a.length===1,'需要唯一字段 '+k);return a[0].slice(k.length+1).trim()}
const set=(s,k,v)=>{field(s,k);return s.replace(new RegExp('^'+k+':.*$','m'),()=>k+': '+v)}
function safe(rel){
 const f=path.resolve(ROOT,rel)
 ok(f.startsWith(ROOT+path.sep),'路径超出工程')
 let p=ROOT
 for(const step of path.relative(ROOT,f).split(path.sep)){
  p=path.join(p,step)
  const stat=fs.lstatSync(p,{throwIfNoEntry:false})
  if(stat?.isSymbolicLink())fail('请先核对符号链接 '+rel)
 }
 return f
}
const read=f=>fs.readFileSync(safe(f),'utf8').replace(/^\uFEFF/,'')
const exists=f=>fs.existsSync(safe(f))
function write(f,v,old){
 const dest=safe(f)
 if(old!==undefined)ok(read(f)===old,'文件已被他人更新，重新读取 '+f)
 if(old===v)return
 if(old===undefined){fs.writeFileSync(dest,v,{flag:'wx'});return}
 const tmp=dest+'.studio-'+process.pid+'-'+Date.now()
 fs.writeFileSync(tmp,v,{flag:'wx'})
 fs.renameSync(tmp,dest)
}
const validRef=v=>!!flow.resolve(v)
function info(){
 const src=read(INDEX)
 const i={src,track:field(src,'Track'),scale:field(src,'Scale'),stage:Number(field(src,'Stage')),version:field(src,'Version'),revision:field(src,'Revision'),
  review:field(src,'Review'),assessment:field(src,'Assessment'),
  also:split(field(src,'Also'),v=>Object.hasOwn(flow.docs,flow.resolve(v).key)),
  active:split(field(src,'Active'),isT),pending:split(field(src,'Pending'),isD),
  latest:split(field(src,'Latest'),isT),writing:split(field(src,'Writing'),validRef)}
 ok(Number.isInteger(i.stage)&&i.stage>=1&&i.stage<=7&&i.version&&i.version!=='-'&&i.revision&&i.latest.length<=1,'核对 Stage / Version / Revision / Latest')
 ok(/^(?:unassessed|(?:ready|failed|concerns) [\da-f]{16})$/.test(i.assessment),'用 assess 命令写入评估，或重置为 unassessed')
 ok(['minimal','standard'].includes(i.track)&&(isD(i.scale)||i.scale==='-'),'Track 为 minimal 或 standard，Scale 为 - 或专项 D 编号')
 flow.requirements(i,null)
 return i
}
const file=id=>flow.resolve(id).path
const keys=id=>Object.keys(flow.base[isT(id)?'task':'decision'].fields)
function recordDraft(i,id){
 const vals={ID:id,State:isT(id)?'active':'proposed',Updated:today(),Date:today(),Version:isD(id)&&i.version==='未构建'?i.revision:i.version,Action:'decision',Supersedes:'-',Decisions:'-'}
 return '# '+id+' · '+(isT(id)?'Handoff':'Decision')+'\n\n'+keys(id).map(k=>k+': '+(vals[k]??'TODO')).join('\n')+'\n\n## Timeline\n'
}
function open(ref,create=false){
 const {path:f,key}=flow.resolve(ref),i=info(),found=exists(f)
 const record=isD(ref)||isT(ref)
 ok(!create||!found,'已有原件，未覆盖 '+f+'。请使用 open '+ref)
 ok(record||found||create,'首次建档请使用 new '+ref)
 if(found&&record)ok(field(read(f),'ID')===ref,'已有文件与 ID 不匹配')
 const expected=i.stage>3&&flow.requirements(i,null).allowed.some(x=>flow.resolve(x).key===key)
 let src=i.src
 if(expected&&i.review==='-')src=set(src,'Review',ref)
 if(!record&&(!flow.core.has(key)||(i.track==='minimal'&&['arch','map','roadmap'].includes(key)))&&!i.also.includes(ref))src=set(src,'Also',list([...i.also,ref]))
 if(!i.writing.includes(ref))src=set(src,'Writing',list([...i.writing,ref]))
 fs.mkdirSync(safe(path.dirname(f)),{recursive:true})
 // Mark the operation first so an interruption can be reconciled without another chat.
 write(INDEX,src,i.src)
 if(!found)write(f,record?recordDraft(i,ref):flow.draft(i,ref,today()))
 console.log((found?'继续 ':'已建 ')+f+'。核对适用版本与 Review，补齐实况和资料入口后运行 finish。')
}
function records(dir,valid){
 if(!exists(dir))return []
 const names=fs.readdirSync(safe(dir)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))
 return names.filter(f=>f.endsWith('.md')&&valid(f.slice(0,-3))).map(f=>{
  const id=f.slice(0,-3),s=read(file(id)),x={}
  for(const k of keys(id)){
   const v=field(s,k)
   ok(v&&!/^(?:TODO|TBD|FIXME)\b/i.test(v),id+' 缺少 '+k);x[k]=v
  }
  ok(x.ID===id,'文件名与 ID 不符 '+id)
  ok(/^## Timeline[ \t]*\r?$/m.test(s),id+' 缺少 Timeline')
  if(isT(id)){
   ok(flow.day(x.Updated),id+' Updated 无效')
   ok(['active','blocked','review','done'].includes(x.State),id+' State 不合法')
   x.refs=split(x.Decisions,isD)
  }else{
   ok(flow.day(x.Date),id+' Date 无效')
   ok(['proposed','accepted','rejected','superseded'].includes(x.State),id+' State 不合法')
   ok(['decision','scale','revoke','release'].includes(x.Action),id+' Action 不合法')
   ok(x.Supersedes==='-'||isD(x.Supersedes),id+' Supersedes 不合法')
   if(x.State==='accepted'){
    ok(!/^(?:-|待确认|未知|未定|无)$/.test(x.Evidence),id+' 缺少决定依据')
    if(x.Action!=='decision'){
     ok(!/^(未构建|未知|待定|-)$/.test(x.Version),id+' 专项授权需明确版本')
     ok(x.Owner==='制作人'&&x.Evidence.length>4&&!/未确认|尚未批准|未授权|待确认|待决定|^未知/.test(x.Evidence),id+' 需制作人明确授权并保留依据')
    }
   }
  }
  return x
 })
}
function inspect(){
 const i=info(),tasks=records(T,isT),decisions=records(D,isD)
 const all=new Map([...tasks,...decisions].map(x=>[x.ID,x]))
 for(const id of [...i.writing,...i.active,...i.pending,...i.latest])ok(exists(file(id))&&(!(isT(id)||isD(id))||all.has(id)),'找不到记录 '+id)
 for(const t of tasks)for(const ref of t.refs)ok(all.has(ref),t.ID+' 引用了缺失的 '+ref)
 for(const d of decisions){
  if(d.State==='superseded')ok(decisions.filter(x=>x.Supersedes===d.ID&&['accepted','superseded'].includes(x.State)).length===1,d.ID+' 需唯一后继决定')
  if(d.Supersedes!=='-'){
   const seen=new Set([d.ID]);let k=d.Supersedes
   while(k!=='-'){ok(all.has(k)&&!seen.has(k),d.ID+' 替代关系缺失或成环');seen.add(k);k=all.get(k).Supersedes}
   if(['accepted','superseded'].includes(d.State))ok(all.get(d.Supersedes).State==='superseded',d.ID+' 请标记原决定为 superseded 并保留旧理由')
  }
 }
 ok(decisions.filter(d=>d.State==='accepted'&&['scale','revoke'].includes(d.Action)).length<=1,'扩量与撤销应形成一条有效的连续决定链，请核对 Supersedes')
 const active=tasks.filter(x=>x.State!=='done').map(x=>x.ID)
 const pending=decisions.filter(x=>x.State==='proposed').map(x=>x.ID)
 const latest=i.writing.filter(isT).at(-1)??i.latest[0]??'-'
 let src=i.src
 for(const [k,v] of Object.entries({Active:list(active),Pending:list(pending),Latest:latest,Writing:'-'}))src=set(src,k,v)
 return {i,src,tasks,decisions}
}
const input=()=>JSON.parse(read(BRIEF))
function evaluate(r,b){return flow.audit(r,b,{field,exists,read})}
function compose(r){
 const old=read(BRIEF),b=JSON.parse(old)
 ok(!b.sample,'演示数据不能作为项目记录')
 const {i,decisions}=r
 b.stage=i.stage;b.version=i.version
 const current=new Set(decisions.map(d=>d.ID))
 const keep=x=>{
  if(x.source==='studio'){ok(current.has(x.id),'原决定已丢失 '+x.id);return false}
  ok(!current.has(x.id),'旧手填与决定重复，先核对 '+x.id)
  return true
 }
 b.asks=(b.asks??[]).filter(keep);b.history=(b.history??[]).filter(keep)
 for(const d of decisions){
  const item={id:d.ID,source:'studio'}
  if(d.State==='proposed')b.asks.push({...item,title:d.Title,options:d.Options,by:d.By,why:d.Reason,suggest:d.Choice,impact:d.Impact,
   reply:d.Action==='decision'?'关于 '+d.ID+'，我的选择是【填写方案】。授权范围另行确认。':''})
  else{
   const action=d.State==='accepted'?({decision:'决定',scale:'批准扩量',revoke:'撤销扩量',release:'交付授权'})[d.Action]:'决定'
   const label=({accepted:'确认',rejected:'否决',superseded:'已替代'})[d.State]
   b.history.push({...item,date:d.Date,version:d.Version,action,revisit:d.Revisit,text:label+' · '+d.Title+'。'+d.Choice+'。'+d.Impact,by:d.Owner,why:d.Reason})
  }
 }
 b.history.sort((x,y)=>x.date.localeCompare(y.date)||x.id.localeCompare(y.id,'en',{numeric:true}))
 if(b.asks.length&&Array.isArray(b.time)&&!b.time.length)b.time=null
 const a=evaluate(r,b)
 b.reviews=a.reviews
 b.workflow={...a.view,events:a.events}
 safe('brief/render.cjs')
 const html=require('../brief/render.cjs').render(b)
 return {old,txt:JSON.stringify(b,null,2)+'\n',html,a}
}
const normalized=x=>x.replace(/\r\n/g,'\n')
function checkDone(r){
 ok(r.src===r.i.src,'存在未收尾或索引未同步的记录')
 const data=compose(r)
 ok(JSON.stringify(JSON.parse(data.old))===JSON.stringify(JSON.parse(data.txt)),'简报与来源不同步，先核对并运行 finish')
 ok(exists(PAGE)&&normalized(read(PAGE))===normalized(data.html),'Brief.html 缺失或已过期，先核对并运行 finish')
 return data.a
}
function finish(r=inspect()){
 // Compute and validate both outputs before any write. The index is the last file to close.
 const data=compose(r),prev=exists(PAGE)?read(PAGE):undefined
 ok(read(INDEX)===r.i.src,'索引已变化，重新接手')
 write(BRIEF,data.txt,data.old)
 write(PAGE,data.html,prev)
 write(INDEX,r.src,r.i.src)
 const a=checkDone(inspect())
 console.log('记录及简报已同步。Active '+field(r.src,'Active')+' / Pending '+field(r.src,'Pending')+' / '+a.view.result+'。不自动改阶段或授权。')
}
function assess(value){
 ok(['failed','unassessed','concerns','ready'].includes(value),'assess failed | unassessed | concerns | ready')
 const r=inspect(),a=evaluate(r,input())
 const stamp=value==='unassessed'?value:value+' '+a.fingerprint
 r.src=set(r.src,'Assessment',stamp);r.i.assessment=stamp
 if(value==='ready'){
  const {view}=evaluate(r,input())
  ok(view.result==='可送审','暂不能标为可送审。'+view.reasons.join('。'))
 }
 finish(r)
}
function review(){
 const a=checkDone(inspect()),v=a.view
 console.log(v.output+' · '+v.target+' · '+v.result+' · '+v.signed)
 for(const d of v.docs)console.log((d.detail?'[?] ':'[+] ')+d.path+' '+d.detail)
 for(const note of [...v.reasons,...v.limits])console.log('- '+note)
 console.log('人工复核　'+v.gate+'\n结构与记录仅供复核。不会改变签收、投入或发布状态。')
 if(v.result!=='可送审')process.exitCode=2
}
function preflight(id){
 ok(isT(id),'ready 需要现有的 T 编号')
 const i=info(),blocked=[],needs=[],unknown=[]
 const f=file(id)
 if(!exists(f))unknown.push('缺少 '+f)
 else{
  const src=read(f)
  const get=k=>{try{return field(src,k)}catch{return ''}}
  if(get('ID')!==id)needs.push('核对任务编号')
  if(get('State')==='blocked')blocked.push('任务标记为 blocked，先解决阻断')
  else if(get('State')!=='active')needs.push('任务不在 active，先核实是否应继续')
  for(const k of ['Owner','Goal','Scope','Criteria','Baseline','Worktree','Recovery','Decisions']){
   const v=get(k)
   if(!v||/^(?:TODO|TBD|FIXME|待填|待定|未知|未定|未确认)/i.test(v)||k!=='Decisions'&&v==='-')needs.push('补齐 '+k)
  }
  if(get('Decisions')&&!needs.includes('补齐 Decisions')){
   for(const ref of split(get('Decisions'),isD)){
    if(!exists(file(ref)))unknown.push('找不到 '+ref)
    else if(field(read(file(ref)),'State')!=='accepted')blocked.push('依赖的决定 '+ref+' 尚未生效或已被替代')
   }
  }
  if(i.stage>1&&!exists(file('gdd')))unknown.push('缺少方向依据')
  if(i.stage>=5&&!flow.history(i.src).some(h=>h.n===4&&h.result==='accepted'))unknown.push('核对预制作与授权范围')
  if(i.scale!=='-'){
   const d=file(i.scale)
   if(!exists(d)||field(read(d),'State')!=='accepted'||field(read(d),'Action')!=='scale')blocked.push('扩量依据尚未生效或已撤回')
  }
  const recent=flow.history(i.src).at(-1)
  if(recent&&recent.n<i.stage&&['hold','reopen'].includes(recent.result))blocked.push('前序工作处于暂停或退回状态')
 }
 const status=blocked.length?'受阻':needs.length?'需补写':unknown.length?'未评估':'材料可供开工复核'
 console.log(id+' · '+status)
 for(const msg of [...blocked,...needs,...unknown])console.log('- '+msg)
 console.log('仍须核对现场、未解决问题、依赖、写入权和授权范围。此命令不分派或执行开发。')
 if(blocked.length||needs.length||unknown.length)process.exitCode=2
}
// Optional comparison for an independent draft. Read only, no locks or grants.
// A change anywhere in the inputs calls for human comparison, even within M1.
function handoff(id,draft,previous){
 ok(isT(id)&&/^Docs\/Proposals\/[A-Za-z0-9][A-Za-z0-9._-]*\.md$/.test(draft)&&
    (previous===undefined||/^[a-f0-9]{64}$/.test(previous))&&process.argv.length<=6,
    'handoff T4 Docs/Proposals/Economy-v0.1.md [stamp]')
 const i=info()
 function hold(reason){
  console.log(JSON.stringify({id,reason,writing:i.writing,action:'hold'}))
  process.exitCode=2
 }
 if(i.writing.includes(id))return hold('writing')
 const task=read(file(id))
 ok(field(task,'ID')===id,'任务编号不符')
 const deps=split(field(task,'Decisions'),isD)
 const refs=['gdd','map',...deps]
 if(refs.some(ref=>i.writing.includes(ref)))return hold('writing')
 if(field(task,'State')!=='active'||!i.active.includes(id))return hold('inactive')
 const paths=field(task,'Scope').match(/(?<![\w./\\-])Docs\/Proposals\/[A-Za-z0-9._-]+\.md(?![\w/\\-]|\.\w)/g)||[]
 if(paths.length!==1||paths[0]!==draft)return hold('check-scope')
 const sources=[i.src,task,draft]
 for(const ref of refs){
  const path=file(ref)
  if(!exists(path)){
   if(isD(ref)||ref==='gdd'&&i.stage>1||ref==='map'&&i.stage>=2&&i.track==='standard')return hold('missing-source')
   sources.push(null)
   continue
  }
  const text=read(path)
  if(isD(ref)&&(field(text,'ID')!==ref||field(text,'State')!=='accepted'))return hold('check-decision')
  sources.push(text)
 }
 const stamp=require('node:crypto').createHash('sha256').update(JSON.stringify(sources)).digest('hex')
 const action=exists(draft)?'compare-existing':!previous?'snapshot':stamp===previous?'unchanged':'recheck'
 console.log(JSON.stringify({id,draft,revision:i.revision,writing:i.writing,stamp,action,changed:previous?stamp!==previous:null,
  note:'只读比对。手动核实实际差异、权限、其他来源与停点。保留已有稿件和他人标记。'}))
 if(action==='compare-existing'||action==='recheck')process.exitCode=2
}
function next(){
 const i=info()
 if(i.writing.length)return console.log('先核对中断写入与实际差异 · '+list(i.writing)+'。不可覆盖其他会话的工作。')
 const r=inspect(),a=evaluate(r,input()),v=a.view
 const blocked=r.tasks.find(t=>t.State==='blocked')
 if(blocked)return console.log('先处理 '+blocked.ID+' 的阻断 · '+blocked.Risks+'。下一步 · '+blocked.Next)
 if(v.result==='未通过')return console.log('先复现并处理关键失败，暂缓扩展。'+v.reasons.join('。'))
 if(i.stage===1&&!exists(file('gdd')))return console.log('从一个玩家情境开始。说清选择、代价与可见后果，形成草案时 new gdd。')
 const urgent=r.decisions.find(d=>d.State==='proposed')
 if(urgent)return console.log('制作人待决定 · '+urgent.ID+' '+urgent.Title+'。最晚节点 · '+urgent.By+'。同步推进不受影响的工作。')
 const active=r.tasks.find(t=>t.State==='active')
 if(active)return console.log('接手 '+active.ID+' · '+active.Next+'。先运行 ready '+active.ID+' 并核对现场。')
 if(v.reasons.length)return console.log('先核对 · '+v.reasons[0]+'。'+v.report)
 if(v.signed==='已记录签收')return console.log('按已确认的范围核实下一步 · '+(a.events.at(-1)?.next||'未记录')+'。不自动推进。')
 console.log('提交评审 · '+v.report)
}
function hook(){
 const e=JSON.parse(fs.readFileSync(0,'utf8'))
 const send=x=>process.stdout.write(JSON.stringify(x))
 if(path.resolve(e.cwd||process.cwd())!==ROOT||e.stop_hook_active)return send({})
 if(e.hook_event_name==='SessionStart')return send({hookSpecificOutput:{hookEventName:'SessionStart',additionalContext:'For game work follow AGENTS.md and its first-run check. Sidebar grouping is optional. Restore via PROJECT.md and only relevant handoffs/decisions. Reconcile unfinished Writing and working changes before resuming. Respect read-only requests.'}})
 if(e.hook_event_name!=='Stop')return send({})
 const i=info()
 if(!i.writing.length)return send({})
 // Static continuation text only. No user content, log text or task titles are injected.
 send({decision:'block',reason:'A studio checkpoint is still open. If this turn owns that work and writes are authorized, save the current verified state (including blockers) per AGENTS.md and run node Studio/memory.cjs finish. Do not start more implementation, invent approval or touch another session’s work. If read-only, interrupted by the user, awaiting permission or unrelated, report the gap only and stop.'})
}
const action=process.argv[2]??'check',arg=process.argv[3]
try{
 if(action==='hook')hook()
 else if(action==='open'||action==='new')open(arg,action==='new')
 else if(action==='finish')finish()
 else if(action==='next')next()
 else if(action==='ready')preflight(arg)
 else if(action==='handoff')handoff(arg,process.argv[4],process.argv[5])
 else if(action==='check'){checkDone(inspect());console.log('结构、关联与简报同步正常。证据及授权须人工复核。')}
 else if(action==='plan'){
  const i=info()
  if(arg!==undefined){ok(/^[1-7]$/.test(arg),'plan 1 至 7');if(i.stage!==Number(arg))Object.assign(i,{stage:Number(arg),review:'-',also:[]})}
  console.log(flow.plan(i,input().mode))
 }
 else if(action==='spec')console.log(flow.explain(arg))
 else if(action==='assess')assess(arg)
 else if(action==='review')review()
 else fail('用法 node Studio/memory.cjs next | plan [1-7] | ready T1 | handoff T4 Docs/Proposals/name.md [stamp] | spec 类型 | new 引用 | open 引用 | finish | check | assess 状态 | review')
}catch(e){
 if(action==='hook')process.stdout.write(JSON.stringify({systemMessage:'项目交接检查未运行，请核对 PROJECT.md 与脚本运行目录。'}))
 else{console.error(e.message);process.exitCode=1}
}
