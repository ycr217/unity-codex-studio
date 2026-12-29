// 离线简报生成器，Node.js 18+。不联网，不改输入。
const fs=require('node:fs'),path=require('node:path')
const here=p=>path.join(__dirname,p)
const flow=require('../Studio/workflow.cjs')
function render(d){
const yes=x=>typeof x==='string'&&!!x.trim()
const check=(ok,msg)=>{if(!ok)throw new Error(msg)}
const need=(obj,keys)=>keys.split(' ').forEach(k=>check(yes(obj?.[k]),'请填写 '+k))
const arr=(x,k)=>{check(Array.isArray(x),'请检查列表 '+k);return x}
const num=x=>Number.isInteger(x)&&x>=0
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const map=(xs,f)=>xs.map(f).join('')
const pad=i=>String(i).padStart(2,'0')
const span=(a,b)=>a===b?a:a+'–'+b
const version=d.version
need(d,'mode name summary date version goal')
check(d.date==='待更新'||flow.day(d.date),'date 必须为真实日期 YYYY-MM-DD')
check(d.stage===1||d.date!=='待更新','请写入本轮核对日期')
check(num(d.stage)&&d.stage>=1&&d.stage<=7,'stage 取 1 至 7')
check(['待定','单人','实时联网','同机多人','异步多人'].includes(d.mode),'检查 mode')
check(d.sample===undefined||typeof d.sample==='boolean','sample 为布尔值')
const pending=d.mode==='待定', multi=!pending&&d.mode!=='单人'
check(!pending||d.stage===1,'待定模式请先确认方向')
const asks=arr(d.asks??[],'asks'),areas=arr(d.areas??[],'areas'),history=arr(d.history??[],'history'),reviews=arr(d.reviews??[],'reviews'),changes=arr(d.changes??[],'changes')
const ids=new Set(),states=['受阻','待验收','进行中','待开始','已验收']
if(!multi)check(!d.multi,'有多人数据时需选择多人模式，避免隐藏验证信息')
for(const item of [...asks,...history]){
 need(item,'id'); check(!ids.has(item.id),'决定编号重复 '+item.id);ids.add(item.id)
}
asks.forEach(x=>need(x,'title by suggest'))
history.forEach(x=>{need(x,'date version action text');check(['决定','批准扩量','撤销扩量','交付授权'].includes(x.action),'检查历史决定类型')})
const stages=new Map()
for(const s of reviews){need(s,'result note');check(num(s.n)&&s.n>=1&&s.n<=d.stage&&['通过','需复核'].includes(s.result)&&!stages.has(s.n),'检查阶段签收');stages.set(s.n,s)}
for(const a of areas){need(a,'area state done next');check(states.includes(a.state),'区域状态错误')
 if(a.state==='已验收')need(a,'evidence')}
if(d.time!=null)for(const a of arr(d.time,'time')){need(a,'name when');check(num(a.min)&&num(a.max)&&a.max>=a.min,'检查时间区间')}
changes.forEach(x=>check(yes(x),'检查 changes 内容'))
const sum=k=>d.time.reduce((n,t)=>n+t[k],0)
const timing=(d.time==null||(!d.time.length&&asks.length))?'待估算':d.time.length?span(sum('min'),sum('max'))+' 分钟':'本轮无需参与'
const actions=areas.filter(a=>states.indexOf(a.state)<2).length
const wf=d.workflow
check(wf&&['未评估','未通过','有保留','可送审'].includes(wf.result),'请从仓库根目录运行 node Studio/memory.cjs finish')
const short=['概念','系统','技术','预制作','生产','打磨','发布']
const path7=flow.stages.map((s,i)=>[short[i],s.output,s.gate])
const flag='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 22V3m0 1Q9 1 13 4t7 0v10q-3 3-7 0t-8 0"/></svg>'
let panel=''
if(multi){
 const m=d.multi||{}
 const n=k=>{check(num(m[k]??0),'多人字段 '+k);return m[k]??0}
 const people=n('people'),minimum=n('minimum'),target=n('target'),bots=n('bots'),rounds=n('rounds')
 check((!minimum||minimum>=2)&&(!target||target>=2)&&(!target||minimum<=target),'检查多人最少组合与目标人数')
 for(const x of [m.tech,m.human,m.scale])if(x)check(['通过','失败','未测','待复核'].includes(x.result),'检查多人验证 result')
 const {tech,human,scale,valid,core,full}=flow.multiStatus(d,version)
 const approved=wf.scale&&d.stage>=4
 const explain=tech==='失败'?'技术验证失败':tech!=='通过'?'补齐技术验证':human==='失败'?'复查互动机制':!core?'暂缓扩量 · 补齐真人观察':d.stage===4&&!approved?'另核投入范围':!full?'补测目标规模':'目标规模已记录'
 const proof=(t,x)=>`<p><b>${t}</b>　${esc([x?.version,x?.id,x?.note].filter(yes).join(' · ')||'未记录')}</p>`
 panel=`<details class="panel mp"><summary><b>多人验证</b><span>技术　<strong>${tech}</strong></span><span>真人　<strong>${people} / ${minimum||'?'}</strong> 人 · ${human==='通过'&&!valid?'组合未确认':human}</span><span>目标　${target||'?'} 人 · ${scale==='通过'&&!full?'条件未齐':scale}</span><span class="${core?'ok':'hot'}">${explain}</span><i></i></summary>
 <div class="detail">最小组合　${esc(m.need||'尚未定义')} · ${rounds} 局 · 另有 ${bots} 个机器人，不计真人。${proof('技术',m.tech)}${proof('真人',m.human)}${proof('目标环境',m.scale)}<p>限当前版本证据。角色分配和各项依据由负责人核实。</p></div></details>`
}
const status=i=>stages.get(i)?.result??(i===d.stage?'本阶段':i<d.stage?wf.track==='minimal'&&[2,3].includes(i)?'合并检查':'缺记录':'后续')
const rail=`<nav class="rail" aria-label="查看各阶段成果">${map(path7,([title],j)=>`<button data-n="${j+1}" aria-expanded="false" aria-controls="stageDetail" ${j+1===d.stage?'aria-current="step"':''} class="${j+1===d.stage?'active':status(j+1)==='通过'?'pass':''}"><span>${status(j+1)==='通过'?'✓':pad(j+1)}</span>${title}</button>`)}</nav><div class="panel passhint" id="stageDetail" hidden></div>`
const fresh=pending&&d.stage===1&&!areas.length&&!asks.length&&!history.length&&!reviews.length&&!changes.length&&wf.target==='-'
const signed=wf.signed==='已记录签收'
const statusClass={'未评估':1,'有保留':1,'未通过':0,'可送审':2}[wf.result]
const gate=`<section class="panel review"><div class="row"><div><span class="meta">本阶段交付　</span><b>${esc(wf.output)}</b></div><div class="row"><span class="badge c${signed?4:fresh?3:statusClass}">${esc(fresh?'尚未立项':signed?'证据已复核':wf.result)}</span><span>${esc(fresh?'首轮讨论':wf.signed)}</span></div></div>
<p>${esc(wf.gate)}</p>
${!fresh&&wf.reasons?.length?`<p class="hot">待处理　${esc(wf.reasons[0])}${wf.reasons.length>1?'　另有 '+(wf.reasons.length-1)+' 项':''}</p>`:''}
<details class="reviewdocs"><summary>${fresh?'查看本阶段文档':'查看依据与边界'}　<i></i></summary>
${map(wf.limits||[],x=>`<p class="hot">${esc(x)}</p>`)}
${wf.scale?`<p><b>${d.stage>=6?'历史扩量范围':'扩量依据'}　${esc(wf.scale.id)} · ${esc(wf.scale.build)}</b>　${esc(wf.scale.choice)}。须核对剩余额度及变更影响。</p>`:''}
${map(fresh?[]:wf.reasons||[],x=>`<p class="hot">${esc(x)}</p>`)}
${map(wf.docs||[],x=>`<p><b>${esc(x.title)}</b> · ${x.direct?'本次提交':'沿用或关联'}　${esc(x.detail||'结构齐备，内容另核')}<br><small>${esc(x.path)}</small></p>`)}
<p>评审范围　${esc(wf.report)}</p></details></section>`
const btn=(s,cls='')=>`<button type="button" class="copy ${cls}" data-copy="${esc(s)}">复制回复</button>`
const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(d.name)} · 制作人简报</title><style>*{box-sizing:border-box}body{--ink:#122f31;--teal:#00675c;--dim:#516969;--line:#dce4e1;margin:0;background:#f4f6f3;color:var(--ink);font:15px/1.6 "Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif;overflow-wrap:anywhere}button,textarea{font:inherit}button,summary{cursor:pointer}button{background:white;color:var(--ink);border:1px solid #cddbd6;padding:6px 13px;font-size:14px;border-radius:9px;font-weight:550}button:hover,summary:hover{color:var(--teal);background:#edf6f1}button:focus-visible,summary:focus-visible{outline:3px solid #da8410;outline-offset:3px}h1,h2,h3,p{margin:0}small,.dim{font-size:13px;color:var(--dim)}h2{font-size:18px}h3{font-size:19px;line-height:1.4}main,header{width:min(92%,1160px);margin:auto}header,.row,.line,.brand,.btns,.time{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header,.row,.line,.time{justify-content:space-between}header{min-height:65px;border-bottom:1px solid #ccd8d3;font-size:14px;padding:10px 0}.brand{font-weight:bold;letter-spacing:1px}.mark{background:#0a514b;color:#f2fae7;display:grid;place-content:center;border-radius:9px;width:34px;height:34px}em,.badge{font-style:normal;font-size:13px;border-radius:6px;padding:2px 8px;display:inline-block;font-weight:550}em,.c1{background:#fff0ce;color:#895000}.meta{font-size:14px;color:var(--teal);font-weight:600;letter-spacing:.5px}h1{font-size:clamp(23px,2.35vw,32px);letter-spacing:-.5px;line-height:1.38;margin:7px 0 15px}main{padding:21px 0 38px}
.rail{display:grid;grid-template-columns:repeat(7,1fr);background:white;border:1px solid var(--line);border-radius:12px;padding:5px;gap:4px}.rail button{display:flex;justify-content:center;gap:9px;align-items:center;border:0;padding:10px 0;color:var(--dim);font-size:14px}.rail button span{font:600 13px Consolas,monospace}.rail .pass{color:var(--teal)}.rail .active,.copy,button[aria-pressed=true]{background:var(--teal);color:#fff}.copy:hover,.rail .active:hover{background:#004d44;color:white}.panel{border:1px solid var(--line);border-radius:14px;background:#fff;overflow:hidden}.in{padding:20px 22px}.grid{display:grid;grid-template-columns:1.45fr 1fr;gap:15px;margin:16px 0}.decision{border-left:4px solid #df9c31}.decision h2,.todo h2,.hint{font-size:14px;letter-spacing:.5px;font-weight:650}.decision h2{color:#91580e}article{margin-top:10px}article+article{border-top:1px solid var(--line);padding-top:16px}article p{margin:6px 0}article .row{margin-top:12px}.note{font-size:14px;color:var(--dim)}.todo{background:#113f3d;color:#fff;border:0}.todo h2,.todo small,.todo .note{color:#c3dad5}.minutes{color:#ddf8ac;font-size:23px}.time{padding:9px 0;border-bottom:1px solid #39605e}.time b{white-space:nowrap}.todo .note{margin-top:13px}.grid h2:not(.todo h2,.decision h2){margin-bottom:8px}
summary{list-style:none}summary::-webkit-details-marker{display:none}summary i{display:inline-block;width:9px;height:9px;border:solid currentColor;border-width:0 1.7px 1.7px 0;transform:rotate(45deg);margin:0 5px 4px 2px;justify-self:end}details[open]>summary i{transform:rotate(225deg);margin-top:5px}.mp summary{display:flex;align-items:center;gap:14px;justify-content:space-between;flex-wrap:wrap;padding:14px 19px;font-size:14px}.mp summary b{font-size:16px}.hot{color:#9c4611;font-weight:bold}.ok{color:var(--teal);font-weight:bold}.detail{padding:14px 20px;background:#f5f9f7;font-size:14px;border-top:1px solid var(--line)}.detail p+p{margin-top:6px}.title{margin:22px 0 11px}.btns{gap:6px}.btns button{font-size:13px}.cell{display:grid;grid-template-columns:1fr .8fr 1.8fr 1.65fr .9fr 18px;align-items:center;gap:12px;padding:13px 19px;font-size:14px}.head{padding-block:9px;background:#e9eeeb;color:var(--dim);font-size:13px}.area{border-top:1px solid var(--line)}.cell span{justify-self:start}.c0{color:#a13923;background:#ffe9df}.c2{color:#28589c;background:#e8f0ff}.c3{color:#596061;background:#e9eeed}.c4{color:#116b55;background:#e0f4e9}.label{display:none}.history summary{padding:15px 21px;font-weight:bold}.history+.history{margin-top:10px}.passhint{padding:12px 18px}.passhint b{margin-right:12px}.danger{margin:13px 0;background:#ffe6dd;color:#9b3217;padding:10px 16px;border-radius:9px}.empty{margin-top:18px;padding:26px}.empty p{margin:9px 0}.plain{padding:12px 20px}.history .detail div+div{border-top:1px solid var(--line);padding-top:10px;margin-top:10px}footer{color:var(--dim);font-size:13px;margin:18px 0}.toast{position:fixed;bottom:15px;left:50%;transform:translateX(-50%);background:#0c3530;color:white;border-radius:12px;padding:12px 18px;max-width:95vw}textarea{display:block;width:100%;color:var(--ink)}
@media(max-width:940px){.grid{grid-template-columns:1fr}.cell{grid-template-columns:1fr 1fr 19px;gap:7px}.head{display:none}.cell .who{grid-area:3/1/4/3;color:var(--dim)}.cell .out{grid-area:2/1}.cell .next{grid-area:2/2}.cell .badge{grid-area:1/2}.cell i{grid-area:1/3}.label{display:block;color:var(--dim);font-size:12px}.rail button{flex-direction:column;font-size:13px;gap:3px}.mp summary{display:grid;grid-template-columns:1fr 1fr 15px;gap:7px}.mp summary b,.mp summary span:last-of-type{grid-column:1/-1}.mp summary i{grid-area:1/3}.mp summary span:nth-child(4){grid-column:1/-1}}
@media(max-width:600px){.rail{grid-template-columns:repeat(4,1fr)}.rail button{padding:6px 1px}.cell,.in{padding:15px}.brand{font-size:13px}header .dim{font-size:12px}main{padding-top:15px}.grid{gap:12px}.mp summary{padding:13px;grid-template-columns:1fr 16px}.mp summary i{grid-area:1/2}.mp summary span{grid-column:1/-1}.mp summary b{grid-column:1}.cell .out,.cell .next,.cell .who{grid-column:1/-1;grid-row:auto}.label{display:inline;margin-right:8px}.title{margin-top:15px}.btns{gap:4px}.btns button{padding:5px 9px}.toast{width:90%}}
@media print{body{background:#fff}header,main{width:100%}.copy,.btns,#print,.toast,nav,.rail,.passhint{display:none}.area[hidden]{display:block}.todo{background:#fff;border:1px solid var(--line)}.todo,.todo h2,.todo small,.todo .note,.minutes{color:var(--ink)}article,.area,.in,.mp,.detail div{break-inside:avoid}.grid{display:block}.in{margin-bottom:10px}.panel{overflow:visible}#none{display:none}}
.review{margin-top:12px;padding:16px 21px}.review p{margin:5px 0 0;font-size:14px}.reviewdocs{margin-top:10px;font-size:14px;color:var(--dim)}.reviewdocs summary{color:var(--teal);font-weight:600}.reviewdocs p{padding:6px 0;border-top:1px solid var(--line)}.mp{margin-top:12px}.history .detail b{font-size:15px}#stageDetail{border-left:4px solid var(--teal);margin-top:7px}#stageDetail p{margin-top:5px}.rail button[aria-expanded=true]:not(.active){background:#e2f1ed;color:#095849}.rail button.active{color:#fff;background:#00675c}.review:has(.c0){border-left:4px solid #ac4938}.history summary .dim{font-weight:400}.line{gap:8px}
@media(max-width:600px){.review{padding:15px}.review>div>.row{gap:6px}h1{font-size:22px}h3{font-size:17px}.review .meta{display:block}.todo .line{flex-wrap:wrap}.history summary{padding:15px}}
@media print{.review,.mp,.history summary{break-inside:avoid}#stageDetail{display:none}.review p{font-size:12px}.dim,small{color:#24373d}}
</style></head><body>
<header><div class="brand"><div class="mark">${flag}</div>制作人简报　/　${esc(d.name)} ${d.sample?'<em>演示数据</em>':''}</div><div class="row"><span class="dim">${esc(d.date)}　·　${esc(wf.target&&wf.target!=='-'?wf.target:version)}</span><button id="print">打印简报</button></div></header>
<main><div class="meta">${wf.track==='standard'?'标准':'轻量'}流程　 /　 ${pending?'立项讨论':esc(d.mode)+'　 /　 '+pad(d.stage)+'　'+path7[d.stage-1][0]+'　 ·　'+esc(status(d.stage))}</div><h1>${esc(d.summary)}</h1>
${rail}
${gate}
${panel}
${fresh?'<div class="grid"><section class="panel in"><h2>首轮交付</h2><p>'+esc(d.goal)+'</p><p class="note">'+esc(d.try)+'</p></section><section class="panel in todo"><h2>制作人评审</h2><p>'+esc(d.next)+'</p><p class="note">上方可查看后续各阶段的预期成果。</p></section></div>':`<div class="grid"><section class="panel in ${asks.length?'decision':''}"><h2>${asks.length?'待制作人决定　'+asks.length:'暂无待决策事项'}</h2>
${map(asks,x=>`<article><div class="row"><h3>${esc(x.title)}</h3><small>${esc(x.id)} · ${esc(x.by)}</small></div><p><b>建议　</b>${esc(x.suggest)}</p><p class="note">${esc(x.why)}</p>${yes(x.options)?'<details><summary class="note">备选与取舍</summary><p class="detail">'+esc(x.options)+'</p></details>':''}<div class="row"><span class="note">${esc(x.impact)}</span>${yes(x.reply)?btn(x.reply):''}</div></article>`)||'<p>'+esc(d.next||wf.report)+'</p>'}
</section><section class="panel in todo"><div class="line"><h2>制作人投入</h2><b class="minutes">${timing}</b></div>
${map(d.time??[],a=>`<div class="time"><div>${esc(a.name)}<br><small>${esc(a.when)}</small></div><b>${span(a.min,a.max)} 分</b></div>`)}<div class="note">${esc(d.wait||'仅含制作人投入，不含等待和团队执行。')}</div></section></div>
<div class="row title"><h2>各区域进展</h2><div class="btns"><button id="all" aria-pressed="true">全部 ${areas.length}</button><button id="priority" aria-pressed="false">受阻和待验收 ${actions}</button><button id="expand">展开证据</button></div></div>
<div class="panel" id="areas"><div class="cell head"><span>区域</span><span>状态</span><span>当前成果</span><span>下一步</span><span>负责人</span></div>
${map([...areas].sort((a,b)=>states.indexOf(a.state)-states.indexOf(b.state)),a=>`<details class="area" data-attn="${states.indexOf(a.state)<2}"><summary class="cell"><b>${esc(a.area)}</b><span class="badge c${states.indexOf(a.state)}">${esc(a.state)}</span><span class="out"><small class="label">成果</small>${esc(a.done)}</span><span class="next"><small class="label">下一步</small>${esc(a.next)}</span><span class="who"><small class="label">负责人</small>${esc(a.owner||'待分配')}</span><i></i></summary><div class="detail">依据　${esc(a.evidence||'尚无记录')}${a.gap?'<p>缺口　'+esc(a.gap)+'</p>':''}</div></details>`)}
<p class="plain" id="none" ${areas.length?'hidden':''}>${areas.length?'当前没有受阻或待验收项。':'本轮尚未提交区域进度。'}</p></div>
<div class="grid"><section class="panel in"><h2>本轮变化</h2>${map(changes,x=>'<p>'+esc(x)+'</p>')||'暂无变更记录。'}</section><section class="panel in"><h2>验证入口</h2><p>${esc(d.try||'尚无试玩入口。')}</p><p class="note">${esc(d.next)}</p></section></div>
`}
<details class="history panel"><summary class="line">阶段成果与签收　<span class="dim">查看七个阶段　<i></i></span></summary><div class="detail"><p>${esc(d.goal)}</p>${map(path7,([name,item,gate],i)=>`<div id="s${i+1}"><b>${pad(i+1)} ${name} · ${item}　${status(i+1)}</b><p>${esc(gate)}</p><p>${esc(flow.stages[i].promote)}</p><p>默认资料　${esc((wf.track==='standard'?flow.stages[i].standard:flow.stages[i].required).map(flow.describe).join("、"))}</p><p>${esc(stages.get(i+1)?.note||flow.stages[i].fail)}</p></div>`)}</div></details>
<details class="history panel"><summary class="line">已决定与影响　<span class="dim">${history.length} 项　<i></i></span></summary><div class="detail">${map([...history].reverse(),a=>`<div><b>${esc(a.id+'　'+a.action)}</b>　${esc(a.date+' · '+a.version)}<p>${esc(a.text)}</p>${a.why?'<p>依据　'+esc(a.by)+' · '+esc(a.why)+'</p>':""}${a.revisit?'<small>复查条件　'+esc(a.revisit)+'</small>':''}</div>`)||'暂无历史决定。'}</div></details>
${wf.events?.length?`<details class="history panel"><summary class="line">签收与退回记录　<span class="dim">${wf.events.length} 次　<i></i></span></summary><div class="detail">${map([...wf.events].reverse(),a=>`<div><b>${pad(a.n)} · ${esc(a.date)} · ${esc(a.version)} · ${esc(({accepted:"签收",limited:"限范围",hold:"暂停",reopen:"重开"})[a.result])}</b><p>${esc(a.scope)}</p><p>${esc(a.next)}</p></div>`)}</div></details>`:""}
<footer>本地快照　·　点击阶段或区域查看详情。复制回复仅生成草稿，发送后由负责人记录决定。</footer></main>
<div class="toast" role="status" hidden></div><script>
const q=s=>document.querySelector(s),list=s=>[...document.querySelectorAll(s)]
let openBefore=[]
let hiddenBefore=[]
window.onbeforeprint=()=>{hiddenBefore=list(".area[hidden]");hiddenBefore.forEach(el=>el.hidden=false);openBefore=list('details:not([open])');openBefore.forEach(el=>el.open=true)}
window.onafterprint=()=>{openBefore.forEach(el=>el.open=false);hiddenBefore.forEach(el=>el.hidden=true)}
q('#print').onclick=()=>window.print()
for(const b of list('.rail button'))b.onclick=()=>{
 const show=b.getAttribute('aria-expanded')!=='true'
 list('.rail button').forEach(x=>x.setAttribute('aria-expanded',String(show&&x===b)))
 q('#stageDetail').hidden=!show
 q('#stageDetail').replaceChildren(...[...q('#s'+b.dataset.n).children].map(x=>x.cloneNode(true)))}
for(const b of list('#all,#priority'))b.onclick=()=>{
 list('#all,#priority').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 list('.area').forEach(x=>x.hidden=b.id==='priority'&&x.dataset.attn!=='true')
 q('#none').hidden=!!q('.area:not([hidden])');refresh()}
function refresh(){q('#expand').textContent=!q('.area:not([hidden])')||q('.area:not([hidden]):not([open])')?'展开证据':'收起证据';q('#expand').disabled=!q('.area:not([hidden])')}
if(q('#expand')){
refresh()
list('.area').forEach(x=>x.ontoggle=refresh)
q('#expand').onclick=()=>{const open=!!q('.area:not([hidden]):not([open])');list('.area:not([hidden])').forEach(x=>x.open=open);refresh()}}
let t
for(const b of list('.copy'))b.onclick=async()=>{
 const box=q('.toast');clearTimeout(t);box.hidden=false
 try{await navigator.clipboard.writeText(b.dataset.copy);box.textContent='已复制草稿，请在对话中确认后发送。';t=setTimeout(()=>box.hidden=true,3500)}
 catch{box.textContent='请选择并复制草稿，按 Esc 关闭。';const area=document.createElement('textarea');area.readOnly=true;area.value=b.dataset.copy;box.append(area);area.select();const close=document.createElement('button');close.textContent='关闭';close.onclick=()=>box.hidden=true;box.append(close)}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')q('.toast').hidden=true})
</script></body></html>`
return html+"\n"
}
module.exports={render}
