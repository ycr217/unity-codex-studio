// Pure conventions and read-only checks. Never launches an editor, network action or a release.
'use strict'
const {createHash}=require('node:crypto')
const {stages,docs,base}=require('./catalog.json')
const assert=(v,m)=>{if(!v)throw Error(m)}
const day=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
const isT=s=>/^T[0-9]+$/.test(s), isD=s=>/^D[0-9]+$/.test(s)
const isMulti=mode=>['实时联网','同机多人','异步多人'].includes(mode)
const core=new Set(stages.flatMap(s=>[...s.required,...s.standard,...s.alternate].map(k=>k.split('/')[0])))
const one=s=>typeof s==='string'&&s.trim().length>0
const basis=i=>i.stage<=3?i.revision:i.version
function resolve(ref){
 assert(typeof ref==='string','需要资料引用，例如 trial/X1')
 if(isT(ref)||isD(ref)){
  const key=isT(ref)?'task':'decision',spec=base[key]
  return {key,spec,path:'Docs/'+spec.path.replace('{id}',ref),ref}
 }
 const [key,id,...rest]=ref.split('/'),spec=docs[key]
 assert(Object.hasOwn(docs,key)&&!rest.length,'资料引用错误 '+ref)
 if(spec.path.includes('{id}')){
  assert(id&&/^[a-z0-9][a-z0-9_-]{0,47}$/i.test(id)&&!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i.test(id),'需要安全编号 '+key+'/ID（ASCII 字母、数字、下划线或短横线）')
 }else assert(id===undefined,key+' 无需另填编号')
 return {key,spec,path:'Docs/'+spec.path.replace('{id}',id),ref}
}
function explain(name){
 const raw=name?.split('/')[0],alias={T:'task',handoff:'task',D:'decision',project:'index',baseline:'index',architecture:'arch',playtest:'play',experiment:'trial',batch:'task'}
 const key=Object.hasOwn(alias,raw)?alias[raw]:raw
 const spec=Object.hasOwn(base,key)?base[key]:Object.hasOwn(docs,key)?docs[key]:resolve(name).spec
 return [spec.title+' · '+spec.role, '触发　'+spec.trigger,'查阅　'+spec.read,'格式　'+spec.format,
 ...Object.entries(spec.fields).map(([k,v])=>'  '+k+'　'+v),'更新　'+spec.refresh,'不写　'+spec.exclude,'示例　'+spec.example].join('\n')
}
function requirements(i,mode){
 const s=stages[i.stage-1]
 assert(!!s,'阶段必须为 1 至 7')
 const standard=i.track==='standard',required=standard?s.standard:s.required
 const pointer=i.review==='-'?null:i.review
 const fixed=i.stage<=3
 const allowed=[...new Set([required[0],...s.alternate])]
 if(pointer)assert(!fixed&&allowed.some(x=>resolve(x).key===resolve(pointer).key),'Review 与当前阶段不符，应为 '+(fixed?'-':allowed.join(' 或 ')+' 一类编号'))
 const primary=fixed?required:!pointer?[]:[pointer]
 const extras=[...i.also,...required.slice(1)]
 if(isMulti(mode)&&(i.stage>=5||(i.stage===4&&(i.scale!=='-'||pointer?.startsWith('slice/')))))extras.push('multi')
 const inherited=[...(i.stage>1?['gdd']:[]),...(i.stage>=4?['baseline']:[])]
 if(standard){
  if(i.stage>2)inherited.push('map')
  if(i.stage>3)inherited.push('arch')
  if(i.stage>4)inherited.push('roadmap')
 }
 return {s,primary,allowed,missing:!primary.length,extras:[...new Set([...inherited,...extras])].filter(k=>!primary.includes(k))}
}
const describe=ref=>ref==='baseline'?'项目索引的 Baseline':resolve(ref).spec.title
function plan(i,mode){
 const {s,primary,allowed,missing,extras}=requirements(i,mode)
 const command=primary[0]??allowed[0]
 return [String(i.stage).padStart(2,'0')+' '+s.title+'　·　'+s.output+'　·　'+i.track,
 '查阅　'+s.read,'执行　'+s.work,'本阶段　'+(missing?'需指定引用，例如 '+allowed.join(' 或 '):primary.join(', ')),
 '复用与附加　'+(extras.join(', ')||'按风险选择'),
 '裁剪　'+s.promote,
 '条件　'+Object.keys(docs).filter(k=>!core.has(k)).join(' / '),
 '验收　'+s.gate,'受阻　'+s.fail,'汇报　'+s.report,'详查　node Studio/memory.cjs spec '+(isT(command)?'task':command.split('/')[0])].join('\n')
}
function draft(i,ref,date){
 const {key,spec}=resolve(ref)
 assert(Object.hasOwn(docs,key),'T 或 D 请使用 open')
 const target=['gdd','map','arch','roadmap'].includes(key)?i.revision:i.version==='未构建'?i.revision:i.version
 return '# '+spec.title+' · '+ref+'\n\nBasis: '+target+'\nUpdated: '+date+'\n\n'+Object.entries(spec.fields).map(([k,v])=>'## '+k+'\n\n<!-- '+v+' -->\nTODO').join('\n\n')+'\n'
}
function history(src){
 const chunks=src.split(/^## Stage history[ \t]*\r?$/m)
 assert(chunks.length===2,'需要唯一 ## Stage history')
 const rows=chunks[1].split(/^## /m)[0].split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('<!--'))
 const events=[]
 for(const row of rows){
  const items=row.replace(/^- /,'').split('|').map(x=>x.trim())
  const [date,n,version,result,scope,next]=items
  assert(items.length===6&&items.every(x=>one(x)&&!/^(-|TODO|待填)$/i.test(x))&&day(date)&&/^[1-7]$/.test(n)&&['accepted','limited','reopen','hold'].includes(result),'阶段历史格式应为 日期 | 阶段号 | 版本 | accepted/limited/reopen/hold | 来源与范围 | 缺口和停点')
  assert(!events.length||date>=events.at(-1).date,'阶段历史须按时间追加')
  events.push({date,n:Number(n),version,result,scope,next})
 }
 return events
}
function latestByStage(events){
 const map=new Map()
 for(const e of events){
  // A return to an earlier stage invalidates later receipts, including same-version approvals.
  for(const n of map.keys())if(n>e.n)map.delete(n)
  map.set(e.n,e)
 }
 return map
}
function multiStatus(b,build){
 if(!isMulti(b.mode))return null
 const m=b.multi||{}
 const state=x=>{
  if(!x||x.result==='未测')return '未测'
  if(!one(x.version)||x.version!==build||build==='未构建')return '需复测'
  if(x.result==='通过'&&(!one(x.id)||!one(x.note)))return '缺依据'
  return ['通过','失败','待复核'].includes(x.result)?x.result:'未测'
 }
 const valid=m.minimum>=2&&m.target>=m.minimum&&m.people>=m.minimum&&m.rounds>0&&one(m.need)
 const tech=state(m.tech),human=state(m.human),scale=state(m.scale)
 return {tech,human,scale,valid:!!valid,core:!!valid&&tech==='通过'&&human==='通过',full:!!valid&&m.people>=m.target&&tech==='通过'&&human==='通过'&&scale==='通过'}
}
function bodyGaps(text,spec){
 const out=[]
 for(const key of Object.keys(spec.fields)){
  const lines=text.split('\n'),start=lines.map((l,j)=>l.trim()==='## '+key?j:-1).filter(x=>x>=0)
  if(start.length!==1){out.push(key);continue}
  const raw=lines.slice(start[0]+1).join('\n').split(/^## /m)[0].replace(/<!--[\s\S]*?-->/g,'').trim()
  if(!raw||/^(?:[-–—?？]+|待填|待定|未填|未知|无|N\/A|未测|未验证|不适用)$/i.test(raw)||/\b(?:TODO|TBD|FIXME)\b/i.test(raw))out.push(key)
 }
 return out
}
function audit(r,b,io){
 const {i,tasks,decisions}=r, {read,exists,field}=io
 const {s,primary,allowed,missing,extras}=requirements(i,b.mode)
 const target=basis(i),events=history(i.src),past=latestByStage(events)
 const docs=[],gaps=[],failures=[],cautions=[],limits=[]
 if(!target||['-','未构建','待定','未知'].includes(target))gaps.push('请先明确本次评审的修订或构建编号')
 if(i.stage>1&&b.mode==='待定')gaps.push('尚未确认游戏模式')
 if(missing)gaps.push('Review 尚未选定，示例 '+s.required[0])
 const digest=createHash('sha256')
 const stamp=(...v)=>digest.update(JSON.stringify(v)+'\n')
 stamp(i.stage,i.track,i.scale,i.version,i.revision,i.review,i.also,b.mode,b.multi||null)
 for(const ref of [...primary,...extras]){
  if(ref==='baseline'){
   const note=(i.src.split(/^## Baseline[ \t]*\r?$/m)[1]||'').split(/^## /m)[0].trim().replace(/\r\n/g,'\n')
   stamp(ref,note)
   const detail=!note||/核实工程|尚待核实|^TODO|^待填/i.test(note)?'尚未记录可复现的技术基线':''
   if(detail)gaps.push(detail)
   docs.push({ref,title:describe(ref),path:'PROJECT.md · Baseline',direct:primary.includes(ref),detail})
   continue
  }
  const doc=resolve(ref), {path,spec,key}=doc, issues=[]
  const direct=primary.includes(ref)
  if(!exists(path))issues.push('尚未创建')
  else{
   const text=read(path).replace(/\r\n/g,'\n');stamp(ref,text)
   if(key==='task'){
    const t=tasks.find(x=>x.ID===ref)
    if(!t||t.Version!==target)issues.push('任务版本与本次验收不符')
    if(t?.State==='blocked')failures.push(ref+' 仍受阻')
    if(!['done','review'].includes(t?.State))issues.push('尚未提交复核')
   }else{
    let source
    try{source=field(text,'Basis');if(!day(field(text,'Updated')))issues.push('更新日期无效')}
    catch{issues.push('缺少唯一的 Basis 或 Updated')}
    if(!source||['-','未构建','未知','TODO','待定'].includes(source))issues.push('缺适用版本')
    else if(direct&&source!==target)issues.push('资料为 '+source+'，本轮为 '+target)
    const empty=bodyGaps(text,spec)
    if(empty.length)issues.push('待补 '+empty.join('、'))
   }
  }
  const detail=issues.join('，')
  docs.push({ref,title:spec.title,path,direct,detail})
  if(detail)gaps.push(spec.title+' · '+detail)
 }
 const prior=[]
 for(let n=1;n<i.stage;n++){
  const row=past.get(n)
  if(i.track==='minimal'&&[2,3].includes(n)&&!row)continue
  if(!row||!['limited','accepted'].includes(row.result))prior.push(String(n))
  else if(row.result==='limited'&&n>=4)prior.push(String(n)+' 仅限试作')
 }
 if(prior.length)gaps.push('前序签收或限定范围缺失 · '+prior.join('、'))
 const mult=multiStatus(b,i.version)
 const scaling=i.scale!=='-',sample=i.review.startsWith('slice/')
 if(mult&&(i.stage>=5||(i.stage===4&&(scaling||sample)))){
  if([mult.tech,mult.human,...(i.stage>=6?[mult.scale]:[])].includes('失败'))failures.push('多人验证出现失败')
  if(mult.tech!=='通过')gaps.push('缺少当前版本有效的多人技术验证')
  if(mult.human!=='通过'||!mult.valid)gaps.push('尚未取得最少真人组合的有效试玩记录')
  if(i.stage>=6&&!mult.full)gaps.push('进入候选前须验证当前版本的目标人数与环境')
 }
 if(mult&&i.stage===4&&!mult.core)limits.push('仅限已批准的可撤回试作，真人体验仍需复核')
 const selected=decisions.find(d=>d.ID===i.scale)
 const accepted=past.get(4)
 const scaleBuild=i.stage===4?i.version:accepted?.version
 const fresh=selected?.State==='accepted'&&selected?.Action==='scale'&&selected.Version===scaleBuild
 const scope=!!fresh&&(i.stage===4?sample&&(!mult||mult.core):i.stage>4&&accepted?.result==='accepted')
 const latest=scope?selected:null
 if(i.stage===4&&!scope&&sample&&(!mult||mult.core))limits.push('扩量另需制作人确认对应样件的范围和上限')
 if(scaling&&i.stage>=4&&!scope)gaps.push('扩量记录缺失、已失效或与适用样件不符，暂停新增批次')
 if(i.stage===5&&!scaling)limits.push('限本次明确批准的单项工作，不含批量复制')
 if(i.stage===7)limits.push('候选验收不授予上传、提审或公开发布权限。核对每项实际授权和回执。')
 const pending=decisions.filter(d=>d.State==='proposed')
 if(pending.length)limits.push('待裁定 '+pending.map(x=>x.ID).join('、')+'，仅推进不受影响的已授权工作')
 if(b.areas?.some(a=>a.state==='受阻'))cautions.push('存在受阻区域，须核对是否影响本次结果')
 // Exclude receipt text, presentation-only prose and the stamp itself. Hashes detect edits, not truth.
 stamp(decisions.map(d=>[d.ID,d.State,d.Version,d.Choice,d.Impact,d.Evidence,d.Action,d.Supersedes]))
 const fingerprint=digest.digest('hex').slice(0,16)
 const [assessment,mark]=i.assessment.split(' ')
 const stale=assessment!=='unassessed'&&mark!==fingerprint
 if(stale)gaps.push('资料、版本或决定已变，须重新评估')
 if(assessment==='failed'&&!stale)failures.push('主 Agent 记录了未通过的必要验证')
 if(assessment==='unassessed')gaps.push('负责人尚未完成证据核对')
 if(assessment==='concerns'&&!stale)cautions.push('已记录需复核的风险')
 const result=failures.length?'未通过':gaps.length?'未评估':cautions.length?'有保留':'可送审'
 const reviews=Array.from(past.values()).filter(x=>x.n<=i.stage).map(x=>({
  n:x.n,version:x.version,result:x.result==='accepted'&&(x.n<i.stage||x.version===target&&result==='可送审')?'通过':'需复核',
  note:[x.date,x.version,({limited:'限范围继续',hold:'暂停',reopen:'重开',accepted:'签收'})[x.result],x.scope,x.next].join(' · ')
 }))
 const receipt=past.get(i.stage)
 let signed='尚无本轮签收'
 if(receipt)signed=receipt.version!==target?'等待本版评审':receipt.result==='accepted'?(result==='可送审'?'已记录签收':'有签收记录，须复核'):({limited:'限范围继续',hold:'已暂停',reopen:'已重开'})[receipt.result]
 return {reviews,events,fingerprint,view:{track:i.track,result,signed,target,output:s.output,gate:s.gate,report:s.report,docs,
  reasons:[...failures,...gaps,...cautions],limits,mult,scale:scope?{id:latest.ID,build:latest.Version,choice:latest.Choice}:null}}
}
module.exports={resolve,describe,plan,draft,requirements,explain,audit,day,basis,core,base,stages,docs,isMulti,multiStatus,history}
