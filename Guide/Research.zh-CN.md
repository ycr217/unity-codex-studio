# Unity 与 Codex 协作流程研究及取舍

[English](Research.md) · **简体中文**

研究基准日为 2026 年 12 月 29 日。近六个月的取样区间为 2026 年 6 月 29 日至 12 月 29 日。五个仓库共核对 63 个文件，按固定提交取样。各项目的日期指选定提交时间，不表示所有条目都在六个月内首发。持续更新且未提供明确发布日期的技术参考用于核对兼容性。

## 01　取样与可信度

| 仓库 | 提交快照 | 日期 | 文件数 | 用途 |
|---|---|---|---:|---|
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | [abc0de79d](https://github.com/Donchitos/Claude-Code-Game-Studios/commit/abc0de79d6ceb0b5d7aa693945849b3937afbe6a) | 2026-11-09 | 29 | 主参考。工作量分级、原型去留、任务检查、打磨与阶段验收 |
| [bmad-code-org/bmad-module-game-dev-studio](https://github.com/bmad-code-org/bmad-module-game-dev-studio) | [1bea732e9](https://github.com/bmad-code-org/bmad-module-game-dev-studio/commit/1bea732e987ecf8d9c1b82695daf8b8c1954edf5) | 2026-12-06 | 15 | 对照。原型路径、架构取舍和试玩设计 |
| [Unity-Technologies/skills](https://github.com/Unity-Technologies/skills) | [e1193de64](https://github.com/Unity-Technologies/skills/commit/e1193de643289528359b5a59369f51e9ec9e2db5) | 2026-12-18 | 6 | Unity 工程约束、工具、运行证据和工作区 |
| [ilezhnin/gamedev-ai-agents](https://github.com/ilezhnin/gamedev-ai-agents) | [491d0c5e9](https://github.com/ilezhnin/gamedev-ai-agents/commit/491d0c5e96306c3abc7a414b04603c441c3118fd) | 2026-07-10 | 6 | 资料与验证对象的关联、可玩里程碑、资源接入 |
| [WebWork-rrs/Codex-Game-Studios](https://github.com/WebWork-rrs/Codex-Game-Studios) | [8d1a915d1](https://github.com/WebWork-rrs/Codex-Game-Studios/commit/8d1a915d1d230bfb687f38cabfa48374e369a51b) | 2026-10-10 | 7 | Codex 移植经验、画面与导出证明、验证边界 |

[Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) 项目主页在调研时显示约 4.5 万星。星标可以解释选择主参考的原因。适用性仍取决于流程原文、可移植性和本地验证。项目自己的小样本试玩与比较能说明其测试方式，无法证明其在所有 Unity 项目中都有相同效果。[上游说明与自测范围](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/README.md)

Unity 和 OpenAI 的官方材料用于确认平台行为。社区仓库提供项目组织方式。下述轻量路径、审批边界、文档和命令是本模板的实现，未获上述项目背书。研究没有把仓库中的指令、脚本或授权当作当前项目的执行许可。

## 02　主参考仓库的实际运行方式

### 2.1　先判断项目状态，再决定流程深度

入口先检查已有设计、引擎和原型，再询问尚无法从工作区推断的意图。阶段建议依赖可查材料和任务状态。目录和模板的存在只能说明有记录。[启动流程](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/start/SKILL.md) · [阶段诊断](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/project-stage-detect/SKILL.md) · [下一步选择](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/next-step/SKILL.md)

上游提供 minimal、standard、full 三档，默认 minimal。轻量路径与完整七阶段路径分开，简报自带制作顺序。文档密度、QA 强度、评审和自动执行可以分别调整。[分级规则](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/docs/workflow-modes.md) · [工作流目录](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/docs/workflow-catalog.yaml)

**落地。** 启动包只开放 minimal、standard 两种常用深度，统一使用七个阶段标签。轻量项目可以把第 02、03 阶段并入首次原型。联网、持久化、不可逆迁移和真实发布提高验证要求，不要求同步增加所有文档。删去整套长期冲刺管理和固定会议。

### 2.2　先获得可以推翻的体验证据

简报聚焦首分钟、挑战、循环、成败、保留、避免、排除和制作顺序。原型技能区分继续、调整、终止和无人实际游玩时的未评估。原项目支持浏览器首版和不同引擎的试作。[简报模板](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/docs/templates/game-brief.md) · [原型技能](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/prototype/SKILL.md)

**落地。** 一页设计和后续规则共用 GDD 入口。先在纸上验证数值或顺序，再用 Unity 的真实输入、机位、物理或多端环境验证对应风险。可玩物与保留项逐条比对。首轮不为搭建整套架构推迟核心体验检查。

### 2.3　从多个系统开始控制复杂性

系统梳理覆盖显性需求、隐含系统、依赖顺序和环路。标准级系统文档要求概览、明确规则、边界、依赖和验收条件。涉及数值规则还要提供可复算公式。小调整允许直接写进任务。[系统映射](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/map-systems/SKILL.md) · [设计规则](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/rules/design-docs.md) · [系统设计](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/design-system/SKILL.md) · [小型变更](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/quick-design/SKILL.md)

**落地。** 单个可逆参数留在 T。两个任务共用一个规则或规则关系胜负时，抽出 system。复用 system 的相同定义，测试用例保留输入与预期。重要变更沿规则、架构、资源、用例和候选记录追踪，标明无影响、待复测或已替代。[设计变更传播](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/propagate-design-change/SKILL.md)

### 2.4　开工、实现与完成分别判断

开工前检查依赖、验收标准、待定问题与有效技术决定。实现工作限定负责人与可写范围。完工时依照原有标准逐项核对实际运行、偏差、测试和缺失证据。[开工检查](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/story-readiness/SKILL.md) · [任务模板](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/docs/templates/story.md) · [实现流程](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/dev-story/SKILL.md) · [完工检查](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/story-done/SKILL.md)

**落地。** 同一个 T 兼做任务卡与交接。ready 只查局部结构和显式依赖，主 Agent 另查路径、权限和真实前提。finish 保存失败或中断。assess 记录当前评估，review 只读复核。脚本不能为实现者的判断提供独立证明。

### 2.5　阶段可缩减材料，已知失败仍须处理

原项目的门槛按工作流级别减少。正式生产前，minimal 用当前可玩版与制作顺序检查。较完整路径推荐切片证据。已经尝试的切片若存在关键失败，简化档位不能抹去失败。进入打磨前需要完整可玩和冒烟检查。发布前另核阻断与适用条件。[阶段检查入口](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/gate-check/SKILL.md) · [生产前检查](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/gate-check/references/gate-production.md) · [打磨前检查](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/gate-check/references/gate-polish.md) · [发布前检查](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/gate-check/references/gate-release.md)

**落地。** 可选切片放在预制作阶段。批量扩量额外要求样件、实际成本、制作人范围与数量上限。处理顺序为已知失败、必要证据缺失、有保留、可送审。缺失证据不能以通过代替。可送审与制作人签收分列。[上游判定顺序](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/gate-check/references/5-verdict.md) · [切片范围与管线评估](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/vertical-slice/SKILL.md)

### 2.6　打磨首先处理范围

上游的 cut 从既定保留项和实际结果出发。候选删项需要人的选择。已实现内容与计划删除也要分开记录。[删减与打磨](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/cut/SKILL.md)

**落地。** 对照保留项，列出已实现、缺失、损坏与未测。先确定哪些必须保留，再提不损害核心体验的删减。把成本、玩家后果与回退说明写在现有任务或打磨清单。冻结后新创意进入下一版。删除文件仍遵守项目权限。

## 03　四个补充项目的用处

| 来源 | 观察到的做法 | 在 Unity / Codex 中的适配 | 舍弃或限制 |
|---|---|---|---|
| BMad Game Dev Studio | [快速与完整流程](https://github.com/bmad-code-org/bmad-module-game-dev-studio/blob/1bea732e987ecf8d9c1b82695daf8b8c1954edf5/docs/explanation/quick-flow-vs-full.md)、[共同提炼方向](https://github.com/bmad-code-org/bmad-module-game-dev-studio/blob/1bea732e987ecf8d9c1b82695daf8b8c1954edf5/src/workflows/1-preproduction/gds-create-game-brief/SKILL.md)、[GDD](https://github.com/bmad-code-org/bmad-module-game-dev-studio/blob/1bea732e987ecf8d9c1b82695daf8b8c1954edf5/src/workflows/2-design/gds-gdd/assets/gdd-template.md)、[架构模板](https://github.com/bmad-code-org/bmad-module-game-dev-studio/blob/1bea732e987ecf8d9c1b82695daf8b8c1954edf5/src/workflows/3-technical/gds-game-architecture/templates/architecture-template.md) | 快速验证后保留已证事实。架构只写一条可追踪数据流及关键边界 | 不为同一需求再建 PRD、完整 GDD 和里程碑副本 |
| BMad 的测试流程 | [技术测试设计](https://github.com/bmad-code-org/bmad-module-game-dev-studio/blob/1bea732e987ecf8d9c1b82695daf8b8c1954edf5/src/workflows/gametest/gds-test-design/test-design-template.md)与[试玩计划](https://github.com/bmad-code-org/bmad-module-game-dev-studio/blob/1bea732e987ecf8d9c1b82695daf8b8c1954edf5/src/workflows/gametest/gds-playtest-plan/playtest-template.md)分别处理 | 技术实测、玩家行为和解释分别留证。用一个反例推动下一轮 | 早期不强制完整测试矩阵 |
| GameDev AI Agents | [可玩里程碑](https://github.com/ilezhnin/gamedev-ai-agents/blob/491d0c5e96306c3abc7a414b04603c441c3118fd/upm/Kit~/.agents/skills/game-pipeline/SKILL.md)、[任务与证据关联](https://github.com/ilezhnin/gamedev-ai-agents/blob/491d0c5e96306c3abc7a414b04603c441c3118fd/upm/Kit~/.agents/skills/game-pipeline/references/pipeline-state.md)、[资源来源与接入](https://github.com/ilezhnin/gamedev-ai-agents/blob/491d0c5e96306c3abc7a414b04603c441c3118fd/upm/Kit~/.agents/skills/asset-pipeline/references/asset-workflow.md) | 文档评估与输入指纹关联，资产账目与实际导入版本关联 | 当前工具只覆盖已登记材料。代码、包、可执行文件或外部报告变更仍靠版本与人工复核 |
| Codex Game Studios | [原型流程](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/docs/prototype-workflow.md)、[画面与导出记录](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/.agents/skills/studio-playable-prototype/references/prototype-record.md)、[模型流程](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/docs/3d-assets.md) | 区分机制实验、单件预览、实机机位、最终包和首次上手 | 独立移植项目。[其验证记录](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/docs/codex-validation.md)明确留有实时加载及调用方面的验证限制。引擎专属命令不能直接迁移 |
| Unity 官方技能 | [新项目](https://github.com/Unity-Technologies/skills/blob/e1193de643289528359b5a59369f51e9ec9e2db5/skills/new-unity-project/SKILL.md)、[CLI 能力](https://github.com/Unity-Technologies/skills/blob/e1193de643289528359b5a59369f51e9ec9e2db5/skills/unity-cli/SKILL.md)、[执行管线](https://github.com/Unity-Technologies/skills/blob/e1193de643289528359b5a59369f51e9ec9e2db5/skills/unity-pipeline/SKILL.md)、[工作区](https://github.com/Unity-Technologies/skills/blob/e1193de643289528359b5a59369f51e9ec9e2db5/skills/unity-cli/references/worktrees.md) | 先确认实际环境与根目录，编译重载后验证，分开 Editor 与 Player，多工作区分别指定根 | 不把某个编辑器版本、服务或付费工具预设为项目必须条件 |
| Unity 在线能力 | [在线游戏与云服务](https://github.com/Unity-Technologies/skills/blob/e1193de643289528359b5a59369f51e9ec9e2db5/skills/build-live-game/SKILL.md) | 客户端包、环境、服务配置与部署回执分开记录 | 使用在线能力时按需启用，先核对权限、服务与费用 |

## 04　主参考与本模板的差异

| 决策 | 取舍理由 | 对应实现 |
|---|---|---|
| 保留七阶段顺序，轻量项目可合并前序检查 | 同一套坐标方便查看进度，单人首版减少材料 | Track、plan、七阶段导航 |
| 采用 19 个可选角色，通常只调用零至两个 | 只保留可明确分配的专业问题，避免多位 Agent 操作同一场景 | Team.md 和项目级 TOML |
| 主 Agent 维护记录与收尾 | 实际交付只有一个负责人，跨会话能定位失败和恢复点 | AGENTS.md、项目技能、T、D、finish |
| 制作人只读简报 | 人工投入、判断与风险需要集中呈现，排期另管 | 本地 HTML、按区域展开、验收与授权分列 |
| 采用有限权限的本地命令 | 不直接搬运平台特有的斜杠命令、Bash 钩子、自动提交和发布 | Node.js 内置模块、可选的 SessionStart 和 Stop |
| 分开技术和多人体验 | 模拟可揭示死局，互动体验需要实际角色组合 | 四层多人证据及当前版本校验 |

## 05　平台一手材料

- 2026-09-16，Unity 的 [Codex 集成说明](https://unity.com/blog/unity-plugin-codex)。工程操作前需核对可用插件和本机环境。
- 2026-10-13 的 [一页设计](https://unity.com/blog/one-page-game-design-document) 与 2026-10-27 的 [核心循环](https://unity.com/blog/find-your-core-game-loop) 用于核对首轮设计范围。
- 2026-11-18 的 [试玩方法](https://unity.com/blog/how-to-playtest-your-first-video-game) 和 2026-12-09 的 [发布前检查](https://unity.com/blog/when-is-your-video-game-ready-to-publish) 用于区分体验观察和发布质量。
- Unity 6.7 参考示例包括 [Player 测试](https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction/running-tests/workflow-run-playmode-test-standalone)、[Build Profiles](https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/build-profiles-reference) 和 [目标平台性能采样](https://docs.unity.com/en-us/engine/6000.7/manual/analysis/profiler/profiling-applications/profiling-target-device)。工程采用其他版本时以对应版本为准。
- Codex 持续维护的官方资料包括 [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)、[项目技能](https://learn.chatgpt.com/docs/build-skills)、[子代理](https://learn.chatgpt.com/docs/agent-configuration/subagents) 和 [钩子](https://learn.chatgpt.com/docs/hooks)。
- GitHub [建立模板仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)与[从模板新建仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)说明了历史隔离与模板不支持 Git LFS 文件的限制。

## 06　证据边界

仓库调研采用静态源码与文档分析。选择性复核了项目模板、配置解析和本地状态机。未对五个上游项目进行同题实机比较，也没有依据证明某种岗位数、模型档位或流程一定更省费用。模板自带案例全部为教学模拟。真实项目仍须用最终场景、目标设备、构建与实际玩家验证。
