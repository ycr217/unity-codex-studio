# Unity Studio roles and assignments

**English** · [简体中文](Team.zh-CN.md)

**The producer owns creative direction, budget, gameplay and art acceptance, batch production and public release. The lead agent coordinates, integrates and reports.** The main conversation keeps the client’s reasoning settings. Assign zero to two relevant specialists for routine work. Start by agreeing on one player situation with the producer. Bring in specialists for specific questions, then have the lead combine their findings. Run existing scripts directly for routine tests or reports.

| Role and Codex name | Effort | When to involve them | Required return |
|---|---|---|---|
| Core game design `game_designer` | High | Starting a game, changing direction or finding that a core choice fails in playtests | One-page proposal, explicit exclusions and a falsifiable question |
| Systems and balance `systems_designer` | High | Interacting rules, progression, reward economy or competitive balance | Formulas, boundary cases, tuning parameters and the next single-variable comparison |
| Levels and onboarding `level_designer` | High | Layout affects routes, guidance, spawn fairness or cooperative roles | A graybox layout, observable behavior and one change to try after failure |
| Architecture `architect` | Extra High | Module boundaries, major dependencies, save compatibility or costly reversals | Recommendation, reasons for rejecting alternatives, experiment, conditions for reconsideration and order of the next two cards |
| Networking `netcode_engineer` | High | Network prototypes, synchronization, reconnects, asynchronous submissions or host departure | State table, fault handling and multi-client reproduction. For edits, include a patch within scope and verification gaps |
| Gameplay `gameplay_engineer` | Medium | A feature or local fix with agreed rules and clear interfaces | Patch, regression cases and scene bindings left to the lead |
| Interface and interaction `ui_engineer` | Medium | HUD, menus or feedback with wireframes or an interaction agreement | UI patch, events to wire up and checks from the actual camera |
| Art direction `art_director` | High | Initial style, benchmark review or a visible departure from the target | Benchmark specification, largest discrepancy and one correction. Sign-off stays with the producer |
| Modeling and textures `model_artist` | Medium | One model to make or revise against an approved sample specification | Editable source, candidate export, preview, polygon count, material slots, provenance and cost |
| Technical art and animation `technical_artist` | High | Skinning, transitions, shader issues or abnormal rendering cost | Minimal fix, reproduction conditions and target-device checks |
| Audio and feedback `audio_designer` | Medium | Interaction sounds, mix priorities or repeated playback | Event-to-sound map, asset needs, listening comparison and provenance gaps |
| Asset inspection `asset_manager` | Light | Batch checks of names, references, dimensions, budgets and metadata | Exceptions, rules, paths and repair order. No bulk renames or moves |
| Dependency analysis `slice_scout` | Medium | Unclear call chains, state ownership or write conflicts before work starts | Up to five findings, minimum change scope and verification method |
| Test execution `test_runner` | Light | Existing test scripts or reports to consolidate | Environment, version, passes, failures, skipped cases and minimal reproduction |
| Human playtests `playtest_lead` | High | Missing human evidence, experiment design, playtest review or a scaling decision | Playtest script, evidence limits, open questions and one variable to change next |
| Independent review `slice_reviewer` | High | Cross-module work, multiplayer arbitration, reopening, saves, important merges or release candidates | Location, impact, reproduction and smallest check by severity. List untested paths even with no blockers |
| Performance `performance_engineer` | High | Device stalls, network congestion, memory or asset budget overruns | One priority experiment, expected benefit, rollback criteria and retest method |
| Builds and releases `build_engineer` | Medium | Playtest builds, platform checks or candidate review | Build checklist, blockers and rollback advice. No uploads or releases |
| Handoffs and reports `report_editor` | Light | Several cards to condense into a brief or handoff | Ready-to-paste changes, conflicts and pending decision IDs. Leave official records to the lead |

## Choose who makes the art

The game team can make art internally or commission individual pieces from a separate Art Studio. Assign each piece to one maker.

| Task | Game lead | Art Studio |
|---|---|---|
| Game project only | Use the roles above for specifications, samples, integration and verification within scope | No participation or startup required |
| Commission studio work | Confirm specifications, record the order ID, check delivery and imports, verify in Unity and report | Select its own roles, tools and skills. Keep sources, licenses and versioned deliveries |
| Shared assets only | Create no game task | Manage candidates and reuse scope independently. Recheck for each future game |

Art Studio operates separately from the 19 game roles. When commissioning work, the game art director still defines the camera and acceptance criteria. Technical art can diagnose integration issues. The model artist avoids duplicating the commission. The game session reads only the [bridge procedure](Studio/ArtStudio.md) for studio work. Studio skills stay in the studio project. The producer reviews the actual game view and sets the next batch limit. See [Template Guide, chapter 9](Guide/Template.md).

## Shared records

The lead maintains official documents and closes out work. Give specialists the task ID, necessary sources, permitted paths and expected evidence. Within their permissions, specialists return results, changed paths, evidence, failed attempts, risks, next steps and choices requiring a decision. The lead verifies and records the findings directly. Reserve any producer-owned module until the producer finishes it, then integrate.

**Assignment format.** Send only the task ID, goal, exclusions, writable and protected paths, baseline, source locations, acceptance evidence and stopping condition. The lead reviews the diff and retests in the final environment. Resolve write conflicts before sharing a workspace. If delegation or a role is unavailable, the lead may follow the same checklist within existing permissions and report who actually did the work.

## Example assignments

| Request | Sequence |
|---|---|
| Edit a line of copy or tune a known value | Edit and verify directly without delegation |
| Discuss a two-player cooperative game | game_designer defines interdependence. playtest_lead designs the smallest human observation. Consult netcode_engineer for network questions only |
| Two simultaneous deliveries score twice | slice_scout traces the cause read-only. netcode_engineer fixes it in an exclusive directory. The lead verifies both clients before slice_reviewer reviews |
| Choose a networking approach | netcode_engineer supplies real constraints. For high rework risk, architect weighs that evidence. Avoid parallel architectures |
| Produce props within the game | art_director defines a benchmark, model_artist makes one, asset_manager checks specifications and the lead integrates it. Wait for producer sign-off before scaling |
| Close a version | build_engineer checks build evidence, slice_reviewer checks cross-system regressions and the lead retests and integrates. Use report_editor only for large reports |

## Reasoning effort and exceptions

The template omits model IDs. The current Codex configuration selects the model. Light maps to `low` and Extra High to `xhigh` in TOML. Role settings take precedence over ad hoc requests. Unnamed tasks default to Medium. Explicit parameters and model choices remain subject to Codex resolution rules. The main conversation is unrestricted by these defaults. Each session allows up to three simultaneous subagent threads independently. Project settings require a trusted environment and a client supporting custom roles.

Specialists first investigate missing information. For unresolved architectural or cross-system questions, return eliminated causes and remaining questions. The lead decides whether to handle them or assign another specialist. Presets keep their settings regardless of difficulty. Read-only and scope limits are operating instructions. Security permissions come from the parent session. Separate conversations can share a directory.

See [OpenAI subagent selection and configuration](https://learn.chatgpt.com/docs/agent-configuration/subagents) and [reasoning effort](https://learn.chatgpt.com/docs/models?surface=app). These effort levels are studio recommendations. Check your account for actual usage.
