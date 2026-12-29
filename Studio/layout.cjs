// Read-only. Use from the repository root. Never opens Unity, loads project code or changes Git.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const base = path.resolve(__dirname, '..')
const problems = [], notes = []
const inside = p => p === base || p.startsWith(base + path.sep)
const folder = p => fs.existsSync(p) && fs.lstatSync(p).isDirectory()
const git = args => spawnSync('git', ['-C', base, ...args], {
  encoding: 'utf8', windowsHide: true, env: {...process.env, GIT_OPTIONAL_LOCKS:'0', GIT_TERMINAL_PROMPT:'0'}
})
function inspect(input) {
  if (!input || path.isAbsolute(input) || input.split(/[\\/]/).includes('..') || /[:*?"<>|\n\r]/.test(input))
    throw Error('请使用仓库内的工程相对路径，根工程使用 .')
  const root = path.resolve(base, input)
  if (!inside(root) || !folder(root)) throw Error('未找到该工程目录。设计阶段可暂缓此检查。')
  const rel = path.relative(base,root).split(path.sep).join('/')
  const prefix = rel ? rel + '/' : ''
  let current = base
  for (const part of rel.split('/').filter(Boolean)) {
    current = path.join(current,part)
    if (fs.lstatSync(current).isSymbolicLink()) throw Error('请直接核实工程目录，不能经由符号链接或联接点。')
  }
  const required=['Assets','Packages','ProjectSettings']
  for (const dir of required) if (!folder(path.join(root,dir))) problems.push('缺少实际目录 '+prefix+dir)
  for (const f of ['Packages/manifest.json','ProjectSettings/ProjectVersion.txt']) {
    const full=path.join(root,f)
    if (!fs.existsSync(full) || !fs.lstatSync(full).isFile()) problems.push('缺少工程文件 '+prefix+f)
  }
  if (!folder(path.join(root,'Assets','_Project'))) notes.push('未建 _Project。已有工程沿用现状，新工程按首次任务建目录。')
  const top=git(['rev-parse','--show-toplevel'])
  if(top.status!==0 || path.relative(base,top.stdout.trim())!=='') {
    notes.push('当前没有以此目录为根的 Git 仓库或 Git 不可用，忽略规则与跟踪状态未验证。')
  } else {
    const cached=['Library','Temp','Logs','Obj','UserSettings','Build','Builds','MemoryCaptures','Recordings'].map(x=>prefix+x+'/')
    for (const name of cached) {
      const probe=name+'__layout_probe__'
      const r=git(['check-ignore','--no-index','-v','--',probe])
      if (r.status!==0 || !/(?:^|[\\/])\.gitignore:\d+:(?!\!)/m.test(r.stdout))
        problems.push('请在版本库 .gitignore 排除 /'+name)
    }
    const tracked=git(['--literal-pathspecs','ls-files','--',...cached])
    if(tracked.status!==0 || tracked.stdout.length) problems.push('存在已跟踪的临时文件或无法核对索引，请检查后再提交。')
    for(const item of ['Packages/manifest.json','ProjectSettings/ProjectVersion.txt','Assets/Example.asset','Assets/Example.asset.meta']){
      const r=git(['check-ignore','--no-index','-q','--',prefix+item])
      if(r.status!==1)problems.push('应提交的路径被忽略或检查出错 '+prefix+item)
    }
  }
  return {root:rel||'.', state:problems.length?'blocked':notes.some(t=>t.includes('未验证'))?'partial':'checked', problems, notes}
}
try {
  const args=process.argv.slice(2)
  if(args.length>1)throw Error('用法 node Studio/layout.cjs [Game|.|相对工程路径]')
  const result=inspect(args[0]||'Game')
  console.log(JSON.stringify(result,null,2))
  if (result.state!=='checked') process.exitCode=2
} catch (error) {
  console.error(error.message)
  process.exitCode=1
}
