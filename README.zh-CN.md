# Unity × Codex 游戏项目模板 V1.4

[English](README.md) · **简体中文**

**[第一次使用 · 快速上手](Guide/QuickStart.zh-CN.md)**　分区可选。用 Codex 打开游戏根，发送“请完成本机首次初始化，先从一个玩家选择开始设计”。初始化保留现有项目与个人偏好，不自动安装软件。

本地可直接打开 `Guide/Handbook.zh-CN.html`。制作人简报右上角可切换为简体中文。游戏离线包包含中英文手册与两份虚构教学快照。独立工作室包含中英文操作指南。

[从模板创建新游戏](https://github.com/ycr217/unity-codex-studio/generate)　·　[下载离线包](https://github.com/ycr217/unity-codex-studio/releases/tag/V1.4)　·　[第二册 · 上手与文件说明](Guide/Template.zh-CN.md)　·　[三册总览](Guide/Handbook.zh-CN.md)

**一个游戏仓库，一套可选的美术交接工具。** 默认独立开发。需要跨游戏复用时，多款游戏可分别连接同一套本机 Art Studio。工作室也能脱离游戏独立使用。

## 快速开始

| 目标 | 从哪里开始 | 第一个可核实的结果 |
|---|---|---|
| 只做游戏 | 通过模板创建独立仓库，建议选 Private。离线用户进入 `project/`。用 Codex 打开包含 `AGENTS.md` 的根目录，按下方启动语讨论设计。 | 先核对一页设计和实验范围。`brief/Brief.html` 显示初始简报。此时没有 Unity 工程是正常的。 |
| 只做美术 | 到 [V1.4 Release](https://github.com/ycr217/unity-codex-studio/releases/tag/V1.4) 取独立 Art Studio 包。用 Python 3.11+ 在 `GameAssets/` 运行 `python -B Tools/art_studio.py doctor`。 | 看到本机工具状态。空库有效，生成服务可保持关闭。 |
| 两者联动 | 先在可信工作室登记位置，再从新游戏明确连接，见下文。 | 游戏端执行 `python -B Studio/art_bridge.py status` 显示 `connected` 和目标代号。不会自动发单或上传。 |

只读自检在游戏根运行 `node Studio/memory.cjs check` 和 `node Studio/memory.cjs next`。GitHub 的 Source code 仅含游戏模板。游戏 ZIP 还包含教学示例。素材、模型、编辑器需另行准备。

**使用范围**　[MIT 许可](LICENSE) 覆盖本模板自编内容。可用于私有和商业项目，分发时保留适用的版权及许可声明。另见 [第三方范围](THIRD_PARTY_NOTICES.zh-CN.md) 与 [安全反馈](SECURITY.zh-CN.md)。

适用于独立开发者和小型团队。默认以一页设计、可玩原型和逐项验收开始。系统复杂后再增加架构、路线图和专业分工。

**首次使用建议先读[第二册《模板使用手册》](Guide/Template.zh-CN.md)。** 日常在主会话确认工作范围，在本地打开 `brief/Brief.html` 查看成果。无需先读工具源码。

| 三册手册 | 内容 |
|---|---|
| [第一册　开发方法论](Guide/Methodology.zh-CN.md) | 从设计、多人验证、技术决策到生产和交付，含代码质量、Git、美术分工与完整示例 |
| [第二册　模板使用手册](Guide/Template.zh-CN.md) | 开局、七阶段分工、简报操作、模板文件清单、21 类新增记录和 2 类可选美术单据 |
| [第三册　技术参考手册](Guide/Reference.zh-CN.md) | 项目规则、命令、评审、23 类记录的字段、接驳命令和排错 |

[手册总览](Guide/Handbook.zh-CN.md) · [研究依据与取舍](Guide/Research.zh-CN.md) · [专业岗位](Team.zh-CN.md) · [简报维护](brief/README.zh-CN.md)

## 建立新游戏

1. 在**模板仓库**选择 **Use this template → Create a new repository**。为该游戏单独命名并核对可见性。克隆生成的仓库，后续游戏开发在新仓库中进行。
2. 在仓库根目录开启 Codex。审阅项目规则和脚本，按需信任本地配置与钩子。项目工具使用 Node.js 内置模块，建议使用受维护的 LTS 版本。没有外部包安装步骤。
3. 首次会话发送下方启动指令。制作人查看本地 `brief/Brief.html`。本地 `Guide/Handbook.zh-CN.html` 是三册总览。打开 `Guide/Template.zh-CN.html` 可按阶段跳转、检索文件和复制操作指令。
4. 方向确定后，在仓库内的 `Game/` 新建 Unity 工程。Unity Hub 打开 `Game/`。Codex 和 Git 保持在仓库根。已有工程按真实路径配置。模板不锁定引擎、渲染管线、平台或联网方案。

```text
从项目根读取 AGENTS.md、PROJECT.md 和适用的项目技能。
本轮只讨论设计。从一次具体的玩家选择开始，每轮聚焦一个关键问题。
先形成一页设计、一个反例和最小验证方案。由主 Agent 维护交接和制作人简报。
待制作人确认实验范围后再开始实现。
```

## 初次实现

阶段 03 或首次获准试作前，主 Agent 确认根目录并记录在 `PROJECT.md` 的 Baseline。新工程默认使用 `Game/Assets/_Project/`，自有代码与专属资源按 `Runtime/Features/<Feature>/` 组织。第三方资源与编辑器工具分开管理。已有工程保持其现状。工程存在后运行 `node Studio/layout.cjs Game`，核对目录、Git 排除项和跟踪状态。完整权责和示例见[第二册第 7 章](Guide/Template.zh-CN.md)。

## 按需连接 Art Studio

**只做游戏**　跳过本节。启动、设计、简报和常规检查都不依赖 Python 或美术库。如需美术，可在游戏内自行制作或导入已获许可的资源。

**首次使用工作室**　从 [V1.4 Release](https://github.com/ycr217/unity-codex-studio/releases/tag/V1.4) 另取 Art Studio 工作室包，完整解压到与游戏相互独立的位置。在 Codex 中打开 `GameAssets/`，核对来源后运行 `python -B Tools/workflow.py register`。每台机器只需登记一次，工作室移位时重新核对。独立使用工作室无需登记。

**选择工具**　打开工作室的 `Dashboard/Flow.html`，按本单、某款游戏或本机默认调整环节。Hunyuan3D、Tripo 和 Blender MCP 在通用包中默认关闭。可以只交接文件。更换工具的详细说明见工作室 `Guide/Workflow.html`。

**已有本机工作室**　将 `Games/Forest/`、`GameAssets/` 和 `Templates/unity-codex-studio/` 并列放置。游戏和工作室根不能相同，也不能互为上级。原模板不绑定。Windows 获准接驳后用 `.\Studio\art.ps1 status` 核对。解释器诊断与迁移步骤见[快速上手](Guide/QuickStart.zh-CN.md)。在克隆出的新游戏根目录向 Codex 发送一次下方指令，每款游戏单独执行。

```text
把这款游戏接入本机 Art Studio。先核对当前游戏目录、项目代号和工作室，再绑定并回报状态。
仅连接，不发单、不制作、不导入。遇到已有绑定冲突时保留原记录。
```

临时位置可由本机会话设置 `ART_STUDIO_ROOT`。接驳需要 Python 3.11+ 和兼容的本机 Art Studio V1.4。模板不含工作室、生成技能、素材或服务凭据。绑定写在本机工作室，游戏无需提交机器路径。

**实际委托时**　游戏主 Agent 生成需求单。工作室会话按授权收单、评估、制作与交付。回到游戏验收后才生成回执。没有后台监听或自动跨会话操作。若只用工作室，直接打开其项目即可。详见[第二册第 9 章](Guide/Template.zh-CN.md)和[第三册第 5 章](Guide/Reference.zh-CN.md)。

## 日常工作

| 入口 | 用法 |
|---|---|
| `AGENTS.md` | 长期规则、责任、验证和停止条件 |
| `PROJECT.md` | 当前阶段、范围、版本、证据入口和签收历史 |
| `brief/Brief.html` | 成果、风险、待决定、个人投入、试玩入口和各区域进度 |
| `Studio/Boards.html` | 可选本地导航，集中查看所选游戏简报、工作室概览和流程快照。选文件与刷新见[快速上手](Guide/QuickStart.zh-CN.md)。 |
| [Team.zh-CN.md](Team.zh-CN.md) | 独立写稿与只读审查的启动词、开工回执和交稿复核 |
| `.agents/skills/unity-studio-workflow/SKILL.md` | 主 Agent 的接手、文档选择、更新、验证与交付程序 |
| `.codex/agents/` | 19 个按需使用的专业角色。主会话沿用客户端档位 |
| `Studio/catalog.json` | 同一套阶段、文档格式、必填字段和排除项 |
| `Studio/ArtStudio.md` | 可选美术交接规程。只有实际接驳或处理联动订单时才读取 |
| `Docs/` | 出现实际需求后建立。不存在空白文档树 |

**轻量流程**　概念 → 系统与技术检查 → 可玩原型 → 单项生产 → 收敛打磨 → 候选与维护。第 02、03 阶段可以并入首次试作。批量制作前另查代表性样件、成本和授权。

**标准流程**　当多个系统相互依赖或需要多人交接时，在 `PROJECT.md` 选择 `Track: standard`。以当前证据补充系统索引、架构、路线图和打磨清单。原型未解决的故障继续保留。

## 本地检查

以下命令从仓库根目录执行。常规记录由主 Agent 维护。只读自检可独立运行。

```bash
node Studio/memory.cjs check
node Studio/memory.cjs next
node Studio/memory.cjs plan
node Studio/memory.cjs spec gdd
node --test Studio/workflow.test.cjs Studio/first-run.test.cjs Studio/handoff.test.cjs Studio/boards.test.cjs
```

使用 `node Studio/memory.cjs finish` 保存并同步当前状态。`review` 返回 2 表示评审尚有缺口，初始空项目属于这种情况。通过结构检查不代表 Unity 验证通过。模板不自动推进、不自动提交或发布。

## 兼容性与升级

- 角色配置不固定模型，项目内按岗位配置推理强度。是否可用取决于实际客户端与账户。若环境不支持，需按实际能力调整项目配置，或由主 Agent 按岗位清单完成可做部分。预设不授予额外权限。
- 钩子可选。启用前核查 `.codex/hooks.json` 和 `Studio/`。只有受支持、已信任的客户端才会运行。突然退出、从未登记的变更和只读会话均不能由钩子保证留档。
- 审查参与者隐私、外部素材许可和构建产物。根目录 `ArtSource/`、`Artifacts/` 与 `.local/` 默认忽略，需另有受控备份。模板不使用 Git LFS。新游戏如需大型文件版本管理，应先确认远端支持和配额。
- 已有项目按差异合并。先保留原始资料和签收，再核对实际成果与新阶段含义。旧模板中的原型与切片合并为新 04，批量制作对应新 05，新增 06 打磨。不能仅按旧编号转换。T 需核对 Version 和 Criteria。旧简报的历史结论先迁入 Stage history。只在副本运行首次同步。

本模板为独立编制的项目约定。参考项目和平台一手资料见 [研究依据](Guide/Research.zh-CN.md)。

## V1.4 独立资产包

在工作室里，一个独立道具版本可以包含源稿、运行模型与贴图、部件表、美术与技术评审、返修证据。工作室主 Agent 在归档前检查包内链接与文件指纹。制作人在概览页查看风险，另行决定是否送入 Unity 测试。已有外部依赖的组合件继续使用原有方式。

[第二册 · 交接流程](Guide/Template.zh-CN.md) · [第三册 · 校验与恢复](Guide/Reference.zh-CN.md) · [独立工作室下载](https://github.com/ycr217/unity-codex-studio/releases/download/V1.4/Art-Studio-V1.4.zip)

## V1.4 升级提示

对已有模板依据差异合并，保留游戏选择、验收记录、引擎布局与资源 GUID。选择工作室联动时先在副本验证订单与回执。工作室会拒绝保存缺少依赖的流程。仍有绑定时请先在目标游戏内断开，再按需取消整台机器的工作室定位。看板仅供内部使用。

升级工作室前备份原目录。在副本中按差异更新工具、项目级技能与手册。保留本机配置、资产库、项目、在制目录、工单和绑定。新工具兼容旧清单，旧资产不会自动重写。
