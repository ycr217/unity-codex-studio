// 离线简报生成器，Node.js 18+。不联网，不改输入。
const fs=require('node:fs'),path=require('node:path')
const here=p=>path.join(__dirname,p)
const flow=require('../Studio/workflow.cjs')
const english={
  "待估算": "Estimate pending",
  "分钟": "min",
  "本轮无需参与": "No producer time needed",
  "未评估": "Unassessed",
  "未通过": "Failed",
  "有保留": "Reservations",
  "可送审": "Ready for review",
  "概念": "Concept",
  "系统": "Systems",
  "技术": "Setup",
  "预制作": "Pre-production",
  "生产": "Production",
  "打磨": "Polish",
  "发布": "Release",
  "通过": "Passed",
  "失败": "Failed",
  "未测": "Untested",
  "待复核": "Recheck",
  "需复核": "Recheck",
  "技术验证失败": "Technical check failed",
  "补齐技术验证": "Complete technical checks",
  "复查互动机制": "Review the interaction",
  "暂缓扩量 · 补齐真人观察": "Hold expansion pending human observation",
  "另核投入范围": "Check the investment scope",
  "补测目标规模": "Test at target scale",
  "目标规模已记录": "Target scale recorded",
  "未记录": "No record",
  "多人验证": "Multiplayer checks",
  "真人": "Human",
  "人": "players",
  "组合未确认": "Roles unconfirmed",
  "目标": "Target",
  "条件未齐": "Requirements incomplete",
  "最小组合": "Minimum group",
  "尚未定义": "Undefined",
  "局": "rounds",
  "另有": "plus",
  "个机器人，不计真人。": "bots excluded from the human count.",
  "目标环境": "Target environment",
  "限当前版本证据。角色分配和各项依据由负责人核实。": "Current version only. The lead checks role coverage and evidence.",
  "本阶段": "Current",
  "合并检查": "Combined check",
  "缺记录": "Missing record",
  "后续": "Upcoming",
  "已记录签收": "Sign-off recorded",
  "尚无本轮签收": "No sign-off this round",
  "等待本版评审": "Awaiting review of this version",
  "有签收记录，须复核": "Sign-off needs review",
  "限范围继续": "Limited scope",
  "已暂停": "On hold",
  "已重开": "Reopened",
  "本阶段交付": "Stage deliverable",
  "尚未立项": "Proposed",
  "证据已复核": "Evidence checked",
  "首轮讨论": "First discussion",
  "待处理": "Open",
  "项": "items",
  "查看本阶段文档": "Stage documents",
  "查看依据与边界": "Evidence and limits",
  "历史扩量范围": "Earlier expansion scope",
  "扩量依据": "Expansion evidence",
  "。须核对剩余额度及变更影响。": ". Check remaining capacity and the impact of changes.",
  "本次提交": "Current submission",
  "沿用或关联": "Existing or related",
  "结构齐备，内容另核": "Structure complete. Check content separately.",
  "评审范围": "Review scope",
  "复制回复": "Copy reply",
  "制作人简报": "Producer brief",
  "演示数据": "Sample data",
  "打印简报": "Print brief",
  "标准": "Standard",
  "轻量": "Minimal",
  "流程": " track",
  "立项讨论": "Concept discussion",
  "首轮交付": "First deliverable",
  "制作人评审": "Producer review",
  "上方可查看后续各阶段的预期成果。": "Select a stage above to see what to expect.",
  "待制作人决定": "Producer decisions",
  "暂无待决策事项": "No pending decisions",
  "建议": "Recommendation",
  "备选与取舍": "Options and trade-offs",
  "制作人投入": "Producer time",
  "分": "min",
  "仅含制作人投入，不含等待和团队执行。": "Producer time only. Excludes waiting and team work.",
  "各区域进展": "Progress by area",
  "全部": "All",
  "受阻和待验收": "Blocked or awaiting review",
  "区域": "Area",
  "状态": "Status",
  "当前成果": "Current result",
  "下一步": "Next step",
  "负责人": "Owner",
  "成果": "Result",
  "待分配": "Unassigned",
  "依据": "Evidence",
  "尚无记录": "No record yet",
  "缺口": "Gap",
  "当前没有受阻或待验收项。": "Nothing is blocked or awaiting review.",
  "本轮尚未提交区域进度。": "No area updates this round.",
  "本轮变化": "Changes this round",
  "暂无变更记录。": "No changes recorded.",
  "验证入口": "How to verify",
  "尚无试玩入口。": "No playtest available yet.",
  "阶段成果与签收": "Stage outcomes and sign-off",
  "查看七个阶段": "View seven stages",
  "默认资料": "Default records",
  "已决定与影响": "Decisions and impact",
  "复查条件": "Revisit when",
  "暂无历史决定。": "No prior decisions.",
  "签收与退回记录": "Review history",
  "次": "reviews",
  "签收": "Accepted",
  "限范围": "Limited",
  "暂停": "Hold",
  "重开": "Reopen",
  "本地快照": "Local snapshot",
  "点击阶段或区域查看详情。复制回复仅生成草稿，发送后由负责人记录决定。": "Select a stage or area for details. Copying a reply creates a draft. The lead records the decision after you send it.",
  "待更新": "Date pending",
  "未构建": "No build",
  "尚未创建": "Not created",
  "单人": "Single-player",
  "实时联网": "Online multiplayer",
  "同机多人": "Local multiplayer",
  "异步多人": "Asynchronous multiplayer",
  "受阻": "Blocked",
  "待验收": "Awaiting review",
  "进行中": "In progress",
  "待开始": "Planned",
  "已验收": "Accepted",
  "决定": "Decision",
  "批准扩量": "Expansion approved",
  "撤销扩量": "Expansion revoked",
  "交付授权": "Delivery authorized",
  "新游戏": "New game",
  "从一次玩家选择开始，明确行动的代价与后果": "Start with one player choice. What does it cost and what happens next?",
  "确定目标玩家、一次有意义的取舍和继续游玩的理由。": "Identify the player, a meaningful trade-off and a reason to keep playing.",
  "用一段具体场景演示两种选择及其可见结果。": "Show two choices and their visible outcomes in one concrete situation.",
  "先交一页设计与首个实验建议，确认范围后再实施。": "Review a one-page design and the first experiment proposal. Confirm scope before implementation.",
  "项目索引的 Baseline": "Project index baseline",
  "任务交接与生产批次": "Task handoff and production batch",
  "一页游戏设计": "One-page game design",
  "制作人能复述一轮并解释为何重玩，确定最小实验、停止条件和不做项。": "The producer can describe a round, explain why to replay and define the smallest experiment, stopping conditions and exclusions.",
  "只有一个核心循环时用一页说明。若两套规则共享状态，转入系统关系梳理。": "Use one page for a single core loop. Map system relationships when two rule sets share state.",
  "分歧回到一个玩家情境。可以继续比较草案，暂缓动工与技术定型。": "Resolve disagreements through one player situation. Compare drafts and defer implementation and technical commitments.",
  "先用一页和一个反例评审方向。": "Review the direction with one page and one counterexample.",
  "核心规则、依赖和首个反例": "Core rules, dependencies and a counterexample",
  "能用同一规则推演正常路径与反例，最先验证的风险已明确。数值规则具备单位与样例。": "Apply the same rule to the normal path and a counterexample. Identify the first risk to test. Give units and examples for numerical rules.",
  "简单规则留在 GDD。系统相互依赖、交给他人实现或存在共享结算时建立系统索引。": "Keep simple rules in the GDD. Add a system index for interdependencies, handoffs or shared scoring.",
  "只澄清会改变结果的缺口。核心选择失效回到 01，技术不确定则做一次隔离实验。": "Clarify gaps that change outcomes. Return to 01 if the choice fails. Isolate technical uncertainty in an experiment.",
  "演示正常一轮和反例各一次。": "Demonstrate a normal round and a counterexample.",
  "可复现的 Unity 基线": "Reproducible Unity baseline",
  "能在指定环境重现启动、验证和回退。关键技术边界有依据，缺失的环境和替代验证已区分。": "Reproduce startup, verification and rollback in the specified environment. Document technical limits, missing environments and substitute checks separately.",
  "轻量项目在 PROJECT 的 Baseline 留证。出现跨模块、存档迁移或联网裁决时建立架构页。": "Use Baseline in PROJECT for the minimal track. Add an architecture page for cross-module work, save migration or network arbitration.",
  "环境或关键风险未解时，先缩小实验范围。允许纸面试作，但不能把它记作 Unity 运行通过。": "Narrow the experiment if the environment or key risks remain unresolved. Record paper prototypes separately from Unity runs.",
  "说明可用环境、已验证边界与恢复点。": "Describe available environments, verified limits and recovery points.",
  "可重复的一局与继续依据": "Repeatable round and evidence for continuing",
  "可复现一轮并逐项核对保留项。提出继续、改向、搁置或未评估。批量前验证标杆质量、单位成本及最小真人组合。": "Reproduce a round and check each essential. Recommend continuing, changing direction, shelving or leaving unassessed. Verify quality, unit cost and minimum human roles before scaling.",
  "普通原型用 T 即可。独立试玩建 play，需确认可复制质量时建 slice。标准路径另把近期两张卡写进路线图。": "Use T for a simple prototype, play for a separate playtest and slice for repeatable quality. On the standard track add the next two cards to the roadmap.",
  "分开技术故障和体验问题。未验证的人际体验仅保留试作，不扩量。若切片已做且关键标准失败，先返修。": "Separate technical failures from experience issues. Keep unverified interactions at prototype scale. Fix a failed critical slice criterion first.",
  "展示一轮、最重要的反例和下一项投入上限。": "Show a round, the most important counterexample and the next investment limit.",
  "一项可玩增量与回归证据": "One playable change and regression evidence",
  "本批达到验收标准，原有路径未退化。收尾前须能从头玩到结尾、通过启动与重开检查，且无已知致命问题。": "Meet acceptance criteria without regressions. Before closing, verify end-to-end play, launch and restart with no known critical issues.",
  "一项玩家可感知的变化复用一张 T。系统越界才增加专项记录。": "Use one T per player-visible change. Add specialized records when crossing system boundaries.",
  "失败时暂停新增内容，修复或退回最后可玩版本。范围变化回 02，标杆变化回 04。": "After failure, stop adding content and fix or restore the last playable build. Return to 02 for scope changes or 04 for benchmark changes.",
  "决定接收、返修、删减或冻结。": "Decide whether to accept, rework, cut or freeze.",
  "冻结清单与最终质量证据": "Frozen scope and final quality evidence",
  "保留项可玩，无致命阻断。目标设备的启动、重开、主要路径及多人目标环境有证据，剩余风险和支持人已明确。": "Verify playable essentials with no critical blockers. Document launch, restart and main paths on target devices and multiplayer in the target environment. Identify risks and support owners.",
  "单次收尾复用 T 的 Criteria、Checks 与 Risks。多项取舍、多个渠道或长期维护时建打磨清单。": "Reuse Criteria, Checks and Risks in T for one closeout. Add a polish list for multiple trade-offs, channels or long-term support.",
  "不在打磨中悄悄加功能。涉及玩法变化回 02 或 04，实装问题回 05，复测受影响路径。": "Keep new features out of polish. Return to 02 or 04 for gameplay changes and 05 for implementation issues. Retest affected paths.",
  "分别列出保留项、待裁定删减项和仍阻碍候选的事项。": "List essentials, proposed cuts and candidate blockers separately.",
  "绑定产物的候选与交付记录": "Candidate and delivery records tied to artifacts",
  "候选有可核验产物、兼容结果、剩余风险、回退步骤和责任人。实际交付另有凭据。": "Record verifiable artifacts, compatibility results, risks, rollback steps and owners. Document actual delivery separately.",
  "每个不可变候选一份记录。按渠道和版本更新回执，线上服务另记环境、监测与恢复。": "Keep one record per immutable candidate. Update receipts by channel and version. For live services record environments, monitoring and recovery.",
  "阻断项回到 05 修复并重走打磨。变更产物须另建候选并复测。无发布授权时只做已授权的内部归档。": "Fix blockers in 05 and repeat polish. Create and retest a new candidate for any artifact change. Without release permission, limit work to authorized internal archiving.",
  "分别记录候选签收、发布授权与实际交付。": "Record candidate acceptance, release authorization and actual delivery separately.",
  "系统索引": "System index",
  "技术架构": "Architecture",
  "原型与试玩记录": "Prototype and playtest record",
  "交付路线与近期任务": "Roadmap and upcoming tasks",
  "垂直切片评审": "Vertical slice review",
  "收敛与打磨清单": "Polish checklist",
  "候选与交付记录": "Candidate and delivery record",
  "风险实验": "Risk experiment",
  "系统规则": "System rules",
  "多人交互与状态": "Multiplayer interactions and state",
  "美术与样件标准": "Art and sample standards",
  "资源台账": "Asset ledger",
  "界面与操作": "Interface and controls",
  "持久化与兼容": "Persistence and compatibility",
  "内容与关卡规格": "Content and level specifications",
  "缺陷与遗留风险": "Defects and remaining risks",
  "验证矩阵": "Verification matrix",
  "平台与运营要求": "Platform and operations requirements"
}

const defaults={
  "name": "新游戏",
  "summary": "从一次玩家选择开始，明确行动的代价与后果",
  "goal": "确定目标玩家、一次有意义的取舍和继续游玩的理由。",
  "next": "先交一页设计与首个实验建议，确认范围后再实施。",
  "try": "用一段具体场景演示两种选择及其可见结果。"
}
function render(d){
const yes=x=>typeof x==='string'&&!!x.trim()
const check=(ok,msg)=>{if(!ok)throw new Error(msg)}
const need=(obj,keys)=>keys.split(' ').forEach(k=>check(yes(obj?.[k]),'请填写 '+k))
const arr=(x,k)=>{check(Array.isArray(x),'请检查列表 '+k);return x}
const num=x=>Number.isInteger(x)&&x>=0
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// Only translate built-in labels. Project text, evidence and approval quotes stay verbatim.
const tr=value=>Object.hasOwn(english,value)
 ? '<bdi data-zh="'+esc(value)+'">'+esc(english[value])+'</bdi>'
 : esc(value)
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
const timing=(d.time==null||(!d.time.length&&asks.length))?tr('待估算'):d.time.length?span(sum('min'),sum('max'))+ ' '+tr('分钟'):tr('本轮无需参与')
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
 const proof=(t,x)=>`<p><b>${tr(t)}</b>　${esc([x?.version,x?.id,x?.note].filter(yes).join(' · '))||tr('未记录')}</p>`
 panel=`<details class="panel mp"><summary><b>${tr('多人验证')}</b><span>${tr('技术')}　<strong>${tr(tech)}</strong></span><span>${tr('真人')}　<strong>${people} / ${minimum||'?'}</strong> ${tr('人')} · ${tr(human==='通过'&&!valid?'组合未确认':human)}</span><span>${tr('目标')}　${target||'?'} ${tr('人')} · ${tr(scale==='通过'&&!full?'条件未齐':scale)}</span><span class="${core?'ok':'hot'}">${tr(explain)}</span><i></i></summary>
 <div class="detail">${tr('最小组合')}　${m.need?esc(m.need):tr('尚未定义')} · ${rounds} ${tr('局')} · ${tr('另有')} ${bots} ${tr('个机器人，不计真人。')}${proof('技术',m.tech)}${proof('真人',m.human)}${proof('目标环境',m.scale)}<p>${tr('限当前版本证据。角色分配和各项依据由负责人核实。')}</p></div></details>`
}
const status=i=>stages.get(i)?.result??(i===d.stage?'本阶段':i<d.stage?wf.track==='minimal'&&[2,3].includes(i)?'合并检查':'缺记录':'后续')
const rail=`<nav class="rail" aria-label="Stage outcomes">${map(path7,([title],j)=>`<button data-n="${j+1}" aria-expanded="false" aria-controls="stageDetail" ${j+1===d.stage?'aria-current="step"':''} class="${j+1===d.stage?'active':status(j+1)==='通过'?'pass':''}"><span>${status(j+1)==='通过'?'✓':pad(j+1)}</span>${tr(title)}</button>`)}</nav><div class="panel passhint" id="stageDetail" hidden></div>`
const fresh=pending&&d.stage===1&&!areas.length&&!asks.length&&!history.length&&!reviews.length&&!changes.length&&wf.target==='-'
const starter=(field,value)=>fresh&&value===defaults[field]?tr(value):esc(value)
const signed=wf.signed==='已记录签收'
const statusClass={'未评估':1,'有保留':1,'未通过':0,'可送审':2}[wf.result]
const gate=`<section class="panel review"><div class="row"><div><span class="meta">${tr('本阶段交付')}　</span><b>${tr(wf.output)}</b></div><div class="row"><span class="badge c${signed?4:fresh?3:statusClass}">${tr(fresh?'尚未立项':signed?'证据已复核':wf.result)}</span><span>${tr(fresh?'首轮讨论':wf.signed)}</span></div></div>
<p>${tr(wf.gate)}</p>
${!fresh&&wf.reasons?.length?`<p class="hot">${tr('待处理')}　${esc(wf.reasons[0])}${wf.reasons.length>1?' '+tr('另有')+' '+(wf.reasons.length-1)+' '+tr('项'):''}</p>`:''}
<details class="reviewdocs"><summary>${tr(fresh?'查看本阶段文档':'查看依据与边界')}　<i></i></summary>
${map(wf.limits||[],x=>`<p class="hot">${esc(x)}</p>`)}
${wf.scale?`<p><b>${tr(d.stage>=6?'历史扩量范围':'扩量依据')}　${esc(wf.scale.id)} · ${esc(wf.scale.build)}</b>　${esc(wf.scale.choice)}${tr('。须核对剩余额度及变更影响。')}</p>`:''}
${map(fresh?[]:wf.reasons||[],x=>`<p class="hot">${esc(x)}</p>`)}
${map(wf.docs||[],x=>`<p><b>${tr(x.title)}</b> · ${tr(x.direct?'本次提交':'沿用或关联')}　${tr(x.detail||'结构齐备，内容另核')}<br><small>${esc(x.path)}</small></p>`)}
<p>${tr('评审范围')}　${tr(wf.report)}</p></details></section>`
const btn=(s,cls='')=>`<button type="button" class="copy ${cls}" data-copy="${esc(s)}">${tr('复制回复')}</button>`
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(fresh&&d.name==='新游戏'?'New game':d.name)} · Producer brief</title><style>*{box-sizing:border-box}body{--ink:#122f31;--teal:#00675c;--dim:#516969;--line:#dce4e1;margin:0;background:#f4f6f3;color:var(--ink);font:15px/1.6 "Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif;overflow-wrap:anywhere}button,textarea{font:inherit}button,summary{cursor:pointer}button{background:white;color:var(--ink);border:1px solid #cddbd6;padding:6px 13px;font-size:14px;border-radius:9px;font-weight:550}button:hover,summary:hover{color:var(--teal);background:#edf6f1}button:focus-visible,summary:focus-visible{outline:3px solid #da8410;outline-offset:3px}h1,h2,h3,p{margin:0}small,.dim{font-size:13px;color:var(--dim)}h2{font-size:18px}h3{font-size:19px;line-height:1.4}main,header{width:min(92%,1160px);margin:auto}header,.row,.line,.brand,.btns,.time{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header,.row,.line,.time{justify-content:space-between}header{min-height:65px;border-bottom:1px solid #ccd8d3;font-size:14px;padding:10px 0}.brand{font-weight:bold;letter-spacing:1px}.mark{background:#0a514b;color:#f2fae7;display:grid;place-content:center;border-radius:9px;width:34px;height:34px}em,.badge{font-style:normal;font-size:13px;border-radius:6px;padding:2px 8px;display:inline-block;font-weight:550}em,.c1{background:#fff0ce;color:#895000}.meta{font-size:14px;color:var(--teal);font-weight:600;letter-spacing:.5px}h1{font-size:clamp(23px,2.35vw,32px);letter-spacing:-.5px;line-height:1.38;margin:7px 0 15px}main{padding:21px 0 38px}
.rail{display:grid;grid-template-columns:repeat(7,1fr);background:white;border:1px solid var(--line);border-radius:12px;padding:5px;gap:4px}.rail button{display:flex;justify-content:center;gap:9px;align-items:center;border:0;padding:10px 0;color:var(--dim);font-size:14px}.rail button span{font:600 13px Consolas,monospace}.rail .pass{color:var(--teal)}.rail .active,.copy,button[aria-pressed=true]{background:var(--teal);color:#fff}.copy:hover,.rail .active:hover{background:#004d44;color:white}.panel{border:1px solid var(--line);border-radius:14px;background:#fff;overflow:hidden}.in{padding:20px 22px}.grid{display:grid;grid-template-columns:1.45fr 1fr;gap:15px;margin:16px 0}.decision{border-left:4px solid #df9c31}.decision h2,.todo h2,.hint{font-size:14px;letter-spacing:.5px;font-weight:650}.decision h2{color:#91580e}article{margin-top:10px}article+article{border-top:1px solid var(--line);padding-top:16px}article p{margin:6px 0}article .row{margin-top:12px}.note{font-size:14px;color:var(--dim)}.todo{background:#113f3d;color:#fff;border:0}.todo h2,.todo small,.todo .note{color:#c3dad5}.minutes{color:#ddf8ac;font-size:23px}.time{padding:9px 0;border-bottom:1px solid #39605e}.time b{white-space:nowrap}.todo .note{margin-top:13px}.grid h2:not(.todo h2,.decision h2){margin-bottom:8px}
summary{list-style:none}summary::-webkit-details-marker{display:none}summary i{display:inline-block;width:9px;height:9px;border:solid currentColor;border-width:0 1.7px 1.7px 0;transform:rotate(45deg);margin:0 5px 4px 2px;justify-self:end}details[open]>summary i{transform:rotate(225deg);margin-top:5px}.mp summary{display:flex;align-items:center;gap:14px;justify-content:space-between;flex-wrap:wrap;padding:14px 19px;font-size:14px}.mp summary b{font-size:16px}.hot{color:#9c4611;font-weight:bold}.ok{color:var(--teal);font-weight:bold}.detail{padding:14px 20px;background:#f5f9f7;font-size:14px;border-top:1px solid var(--line)}.detail p+p{margin-top:6px}.title{margin:22px 0 11px}.btns{gap:6px}.btns button{font-size:13px}.cell{display:grid;grid-template-columns:1fr .8fr 1.8fr 1.65fr .9fr 18px;align-items:center;gap:12px;padding:13px 19px;font-size:14px}.head{padding-block:9px;background:#e9eeeb;color:var(--dim);font-size:13px}.area{border-top:1px solid var(--line)}.cell span{justify-self:start}.c0{color:#a13923;background:#ffe9df}.c2{color:#28589c;background:#e8f0ff}.c3{color:#596061;background:#e9eeed}.c4{color:#116b55;background:#e0f4e9}.label{display:none}.history summary{padding:15px 21px;font-weight:bold}.history+.history{margin-top:10px}.passhint{padding:12px 18px}.passhint b{margin-right:12px}.danger{margin:13px 0;background:#ffe6dd;color:#9b3217;padding:10px 16px;border-radius:9px}.empty{margin-top:18px;padding:26px}.empty p{margin:9px 0}.plain{padding:12px 20px}.history .detail div+div{border-top:1px solid var(--line);padding-top:10px;margin-top:10px}footer{color:var(--dim);font-size:13px;margin:18px 0}.toast{position:fixed;bottom:15px;left:50%;transform:translateX(-50%);background:#0c3530;color:white;border-radius:12px;padding:12px 18px;max-width:95vw}textarea{display:block;width:100%;color:var(--ink)}
@media(max-width:940px){.grid{grid-template-columns:1fr}.cell{grid-template-columns:1fr 1fr 19px;gap:7px}.head{display:none}.cell .who{grid-area:3/1/4/3;color:var(--dim)}.cell .out{grid-area:2/1}.cell .next{grid-area:2/2}.cell .badge{grid-area:1/2}.cell i{grid-area:1/3}.label{display:block;color:var(--dim);font-size:12px}.rail button{flex-direction:column;font-size:13px;gap:3px}.mp summary{display:grid;grid-template-columns:1fr 1fr 15px;gap:7px}.mp summary b,.mp summary span:last-of-type{grid-column:1/-1}.mp summary i{grid-area:1/3}.mp summary span:nth-child(4){grid-column:1/-1}}
@media(max-width:600px){.rail{grid-template-columns:repeat(4,1fr)}.rail button{padding:6px 1px}.cell,.in{padding:15px}.brand{font-size:13px}header .dim{font-size:12px}main{padding-top:15px}.grid{gap:12px}.mp summary{padding:13px;grid-template-columns:1fr 16px}.mp summary i{grid-area:1/2}.mp summary span{grid-column:1/-1}.mp summary b{grid-column:1}.cell .out,.cell .next,.cell .who{grid-column:1/-1;grid-row:auto}.label{display:inline;margin-right:8px}.title{margin-top:15px}.btns{gap:4px}.btns button{padding:5px 9px}.toast{width:90%}}
bdi[data-zh]{display:inline}.rail button{flex-wrap:wrap} @media print{#language{display:none}body{background:#fff}header,main{width:100%}.copy,.btns,#print,.toast,nav,.rail,.passhint{display:none}.area[hidden]{display:block}.todo{background:#fff;border:1px solid var(--line)}.todo,.todo h2,.todo small,.todo .note,.minutes{color:var(--ink)}article,.area,.in,.mp,.detail div{break-inside:avoid}.grid{display:block}.in{margin-bottom:10px}.panel{overflow:visible}#none{display:none}}
.review{margin-top:12px;padding:16px 21px}.review p{margin:5px 0 0;font-size:14px}.reviewdocs{margin-top:10px;font-size:14px;color:var(--dim)}.reviewdocs summary{color:var(--teal);font-weight:600}.reviewdocs p{padding:6px 0;border-top:1px solid var(--line)}.mp{margin-top:12px}.history .detail b{font-size:15px}#stageDetail{border-left:4px solid var(--teal);margin-top:7px}#stageDetail p{margin-top:5px}.rail button[aria-expanded=true]:not(.active){background:#e2f1ed;color:#095849}.rail button.active{color:#fff;background:#00675c}.review:has(.c0){border-left:4px solid #ac4938}.history summary .dim{font-weight:400}.line{gap:8px}
@media(max-width:600px){.review{padding:15px}.review>div>.row{gap:6px}h1{font-size:22px}h3{font-size:17px}.review .meta{display:block}.todo .line{flex-wrap:wrap}.history summary{padding:15px}}
@media print{.review,.mp,.history summary{break-inside:avoid}#stageDetail{display:none}.review p{font-size:12px}.dim,small{color:#24373d}}
</style></head><body>
<header><div class="brand"><div class="mark">${flag}</div>${tr('制作人简报')}　/　${starter('name',d.name)} ${d.sample?'<em>'+tr('演示数据')+'</em>':''}</div><div class="row"><span class="dim">${tr(d.date)}　·　${tr(wf.target&&wf.target!=='-'?wf.target:version)}</span><button id="language" lang="zh-CN">简体中文</button><button id="print">${tr('打印简报')}</button></div></header>
<main><div class="meta">${tr(wf.track==='standard'?'标准':'轻量')}${tr('流程')}　 /　 ${pending?tr('立项讨论'):tr(d.mode)+'　 /　 '+pad(d.stage)+'　'+tr(path7[d.stage-1][0])+'　 ·　'+tr(status(d.stage))}</div><h1>${starter('summary',d.summary)}</h1>
${rail}
${gate}
${panel}
${fresh?'<div class="grid"><section class="panel in"><h2>'+tr('首轮交付')+'</h2><p>'+starter('goal',d.goal)+'</p><p class="note">'+starter('try',d.try)+'</p></section><section class="panel in todo"><h2>'+tr('制作人评审')+'</h2><p>'+starter('next',d.next)+'</p><p class="note">'+tr('上方可查看后续各阶段的预期成果。')+'</p></section></div>':`<div class="grid"><section class="panel in ${asks.length?'decision':''}"><h2>${asks.length?tr('待制作人决定')+' '+asks.length:tr('暂无待决策事项')}</h2>
${map(asks,x=>`<article><div class="row"><h3>${esc(x.title)}</h3><small>${esc(x.id)} · ${esc(x.by)}</small></div><p><b>${tr('建议')}　</b>${esc(x.suggest)}</p><p class="note">${esc(x.why)}</p>${yes(x.options)?'<details><summary class="note">'+tr('备选与取舍')+'</summary><p class="detail">'+esc(x.options)+'</p></details>':''}<div class="row"><span class="note">${esc(x.impact)}</span>${yes(x.reply)?btn(x.reply):''}</div></article>`)||'<p>'+(d.next?esc(d.next):tr(wf.report))+'</p>'}
</section><section class="panel in todo"><div class="line"><h2>${tr('制作人投入')}</h2><b class="minutes">${timing}</b></div>
${map(d.time??[],a=>`<div class="time"><div>${esc(a.name)}<br><small>${esc(a.when)}</small></div><b>${span(a.min,a.max)} ${tr('分')}</b></div>`)}<div class="note">${d.wait?esc(d.wait):tr('仅含制作人投入，不含等待和团队执行。')}</div></section></div>
<div class="row title"><h2>${tr('各区域进展')}</h2><div class="btns"><button id="all" aria-pressed="true">${tr('全部')} ${areas.length}</button><button id="priority" aria-pressed="false">${tr('受阻和待验收')} ${actions}</button><button id="expand">Show evidence</button></div></div>
<div class="panel" id="areas"><div class="cell head"><span>${tr('区域')}</span><span>${tr('状态')}</span><span>${tr('当前成果')}</span><span>${tr('下一步')}</span><span>${tr('负责人')}</span></div>
${map([...areas].sort((a,b)=>states.indexOf(a.state)-states.indexOf(b.state)),a=>`<details class="area" data-attn="${states.indexOf(a.state)<2}"><summary class="cell"><b>${esc(a.area)}</b><span class="badge c${states.indexOf(a.state)}">${tr(a.state)}</span><span class="out"><small class="label">${tr('成果')}</small>${esc(a.done)}</span><span class="next"><small class="label">${tr('下一步')}</small>${esc(a.next)}</span><span class="who"><small class="label">${tr('负责人')}</small>${a.owner?esc(a.owner):tr('待分配')}</span><i></i></summary><div class="detail">${tr('依据')}　${a.evidence?esc(a.evidence):tr('尚无记录')}${a.gap?'<p>'+tr('缺口')+'　'+esc(a.gap)+'</p>':''}</div></details>`)}
<p class="plain" id="none" ${areas.length?'hidden':''}>${tr(areas.length?'当前没有受阻或待验收项。':'本轮尚未提交区域进度。')}</p></div>
<div class="grid"><section class="panel in"><h2>${tr('本轮变化')}</h2>${map(changes,x=>'<p>'+esc(x)+'</p>')||tr('暂无变更记录。')}</section><section class="panel in"><h2>${tr('验证入口')}</h2><p>${d.try?starter('try',d.try):tr('尚无试玩入口。')}</p><p class="note">${starter('next',d.next)}</p></section></div>
`}
<details class="history panel"><summary class="line">${tr('阶段成果与签收')}　<span class="dim">${tr('查看七个阶段')}　<i></i></span></summary><div class="detail"><p>${starter('goal',d.goal)}</p>${map(path7,([name,item,gate],i)=>`<div id="s${i+1}"><b>${pad(i+1)} ${tr(name)} · ${tr(item)}　${tr(status(i+1))}</b><p>${tr(gate)}</p><p>${tr(flow.stages[i].promote)}</p><p>${tr('默认资料')}　${(wf.track==='standard'?flow.stages[i].standard:flow.stages[i].required).map(flow.describe).map(tr).join(" · ")}</p><p>${stages.get(i+1)?.note?esc(stages.get(i+1).note):tr(flow.stages[i].fail)}</p></div>`)}</div></details>
<details class="history panel"><summary class="line">${tr('已决定与影响')}　<span class="dim">${history.length} ${tr('项')}　<i></i></span></summary><div class="detail">${map([...history].reverse(),a=>`<div><b>${esc(a.id)+'　'+tr(a.action)}</b>　${esc(a.date+' · '+a.version)}<p>${esc(a.text)}</p>${a.why?'<p>'+tr('依据')+'　'+esc(a.by)+' · '+esc(a.why)+'</p>':""}${a.revisit?'<small>'+tr('复查条件')+'　'+esc(a.revisit)+'</small>':''}</div>`)||tr('暂无历史决定。')}</div></details>
${wf.events?.length?`<details class="history panel"><summary class="line">${tr('签收与退回记录')}　<span class="dim">${wf.events.length} ${tr('次')}　<i></i></span></summary><div class="detail">${map([...wf.events].reverse(),a=>`<div><b>${pad(a.n)} · ${esc(a.date)} · ${esc(a.version)} · ${tr(({accepted:"签收",limited:"限范围",hold:"暂停",reopen:"重开"})[a.result])}</b><p>${esc(a.scope)}</p><p>${esc(a.next)}</p></div>`)}</div></details>`:""}
<footer>${tr('本地快照')}　·　${tr('点击阶段或区域查看详情。复制回复仅生成草稿，发送后由负责人记录决定。')}</footer></main>
<div class="toast" role="status" hidden></div><script>
const q=s=>document.querySelector(s),list=s=>[...document.querySelectorAll(s)]
let chinese=false
const ui=(en,zh)=>chinese?zh:en
const language=q('#language')
for(const label of list('[data-zh]'))label.dataset.en=label.textContent
function switchLanguage(){
 chinese=!chinese
 document.documentElement.lang=ui('en','zh-CN')
 language.textContent=ui('简体中文','English')
 language.lang=ui('zh-CN','en')
 for(const label of list('[data-zh]'))label.textContent=ui(label.dataset.en,label.dataset.zh)
 q('.rail').setAttribute('aria-label',ui('Stage outcomes','查看各阶段成果'))
 document.title=q('.brand').textContent.trim()
 if(q('#expand'))refresh()
}
language.onclick=switchLanguage
if(location.hash==='#zh-CN')switchLanguage()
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
function refresh(){q('#expand').textContent=!q('.area:not([hidden])')||q('.area:not([hidden]):not([open])')?ui('Show evidence','展开证据'):ui('Hide evidence','收起证据');q('#expand').disabled=!q('.area:not([hidden])')}
if(q('#expand')){
refresh()
list('.area').forEach(x=>x.ontoggle=refresh)
q('#expand').onclick=()=>{const open=!!q('.area:not([hidden]):not([open])');list('.area:not([hidden])').forEach(x=>x.open=open);refresh()}}
let t
for(const b of list('.copy'))b.onclick=async()=>{
 const box=q('.toast');clearTimeout(t);box.hidden=false
 try{await navigator.clipboard.writeText(b.dataset.copy);box.textContent=ui('Draft copied. Review it in the conversation before sending.','已复制草稿，请在对话中确认后发送。');t=setTimeout(()=>box.hidden=true,3500)}
 catch{box.textContent=ui('Select and copy the draft. Press Esc to close.','请选择并复制草稿，按 Esc 关闭。');const area=document.createElement('textarea');area.readOnly=true;area.value=b.dataset.copy;box.append(area);area.select();const close=document.createElement('button');close.textContent=ui('Close','关闭');close.onclick=()=>box.hidden=true;box.append(close)}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')q('.toast').hidden=true})
</script></body></html>`
return html+"\n"
}
module.exports={render}
