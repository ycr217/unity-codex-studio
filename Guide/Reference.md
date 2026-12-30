# Unity × Codex Technical Reference

**English** · [简体中文](Reference.zh-CN.md)

Volume III　Configuration, commands and record formats　·　V1.4　·　[Template Guide](Template.md)　·　[Development Methodology](Methodology.md)　·　[Handbook](Handbook.md)

**Audience**　Technical leads, lead agents and template maintainers can consult this reference as needed. For everyday reviews, use Volume II. Run commands from the repository root. Only run commands that write files in an authorized project or an isolated test copy.

| Question | Where to look |
|---|---|
| Are the project instructions active? How do I save and resume work? | Chapter 1 |
| What is under review? Which checks are automated? | Chapter 2 |
| How do I fill in the index, a T or D record, the brief or a specialist document? | Chapter 3, by name or filename |
| How do I troubleshoot, verify and maintain the template? | Chapter 4 |
| How do I connect Art Studio, check records and troubleshoot connections or disconnections? | Chapter 5 |

**[V1.4 quick start](QuickStart.md)**　Local setup. Run `node Studio/first-run.cjs` for read-only checks. Add `--apply` to remember the result in ignored `.studio-local/first-run.json`. Use `--unity MyGame` to check a chosen root relative to the game and `--hub <folder>` to check a custom parent containing editor version folders. Keep `--details` local. A changed machine, location or detected setup causes another check. Preserve an unreadable state file for inspection. Test with `node --test Studio/first-run.test.cjs`. No installation, editor launch, game creation or studio binding occurs.

## 01　Codex project instructions and tools

Keep rules that apply across tasks in `AGENTS.md`. Put the current stage, objectives and task progress in `PROJECT.md`. Keeping these separate prevents temporary constraints from affecting later work after they expire.

### 1.1　Instruction scope

At startup, Codex reads applicable global and project instructions. Global configuration normally lives in `~/.codex` or in the directory specified by `CODEX_HOME`. Codex typically looks for project instructions in each directory from the Git root down to the working directory. At each level, it prefers a nonempty `AGENTS.override.md`, then `AGENTS.md`, then configured fallback filenames.

A session started at the root cannot assume that it has loaded all instructions in subdirectories. Start a session in the relevant directory or use the root instructions to require reading local rules before editing that path. The default combined limit for project instructions is 32 KiB. Check the actual client settings.

### 1.2　Writing rules

For each rule, state when it applies, who acts, what to do, what evidence to collect and how to handle an incomplete check. Start with mistakes that have actually happened. Turn reliably detectable problems into tests.

| Trigger | Action | Acceptance evidence |
|---|---|---|
| Shared scoring changes | Test normal submissions, retries and late requests after a new round starts | Authoritative result, values on each client, version and untested environments |
| A Unity asset moves | Keep its `.meta` file and check scene and prefab references | Unchanged GUID and valid references after reopening |
| Several contributors edit in parallel | Assign a single writer for shared files and allocate writable directories | File ownership, integration order and post-merge test results |
| Advice only or explicitly read-only work | Limit work to inspection and explanation | No file changes |

**Example instruction**

```text
When a change affects shared scoring, verify duplicate requests and round resets.
Compare the authoritative result with the value shown on each participating client.
Record the build, environment, expected values, actual values and evidence path.
If a required client is unavailable, mark that check as untested and give a reproduction procedure.
```


**Where rules belong.** Keep responsibilities, approval boundaries, project constraints, recovery steps and closing procedures at the root. Put stage procedures in `.agents/skills/unity-studio-workflow/SKILL.md`, roles in `.codex/agents/` and document specifications in `Studio/catalog.json`. For new project conventions, state the trigger, prohibited actions, verification steps and how to report a check that cannot run. Use tests wherever they can enforce behavior.

### 1.3　Commands for the lead agent

Run these from the repository root. Prefix every subcommand with `node Studio/memory.cjs`. The producer need not run them individually. The T and D numbers are examples. Check existing IDs first.

| Subcommand | Access | Purpose |
|---|---|---|
| `next` | Read | Suggest one action based on the writing marker, blockers, proposals and recorded results |
| `plan` or `plan 4` | Read | Show minimum and conditional documents, checks and conditions for returning to an earlier step for the current or specified stage |
| `spec gdd`, `spec T`, `spec D` | Read | Show the structure of one document type with good and bad examples. See Chapter 3 for other types |
| `new gdd`, `new play/P1` | Write | Create a blank document on demand. Refuse to overwrite existing files. Fill in actual content before saving |
| `open T4`, `open D01` | Write | Start or resume a T or D and set Writing. Use `open gdd` for an existing design document |
| `ready T4` | Read | Check required starting fields and explicit dependencies. Then verify the environment, open questions and write boundaries |
| `handoff T4 Docs/Proposals/Economy-v0.1.md [stamp]` | Read | Compare one independent proposal with a saved assignment. No edits or authorization. |
| `finish` | Write | Validate and save the handoff, update derived decisions and history, and generate the brief. Drafts and blocked work can be saved |
| `check` | Read | Check references, status and synchronization of brief data and HTML |
| `assess unassessed` | Write | Reset the current evidence assessment and save the current state |
| `assess failed`, `assess concerns`, `assess ready` | Write | After verifying evidence, the lead agent records failure, outstanding concerns or readiness for review and updates the brief |
| `review` | Read | Show current documents, review gaps, acceptance and scope guidance. Leave the stage unchanged |

**Exit status.** A successful `check` confirms structure and synchronization. For `ready` and `review`, exit code 2 indicates missing information or a blocker. Code 1 indicates a data, reference, invocation or synchronization error. A `review` status of 0 means only that the work is ready for review. Acceptance and permission to proceed each require evidence.

**Optional draft comparison.** For a saved active T with one literal `Docs/Proposals/Name.md` in Scope, run `node Studio/memory.cjs handoff T4 Docs/Proposals/Economy-v0.1.md` after saving the assignment. Use an ASCII filename with letters, digits, periods, underscores or hyphens beginning with a letter or digit. For other layouts compare manually. Send the returned `stamp` in the prompt. Append that value as the last argument at startup and immediately before delivery. Keep the stamp out of its own inputs.

The stamp covers PROJECT, the T, the path, GDD, systems map and referenced D records. `snapshot` and `unchanged` return 0. Exit 2 calls for review. `recheck` means inputs changed, including a receipt or unrelated edits. Compare actual changes and record the result. `compare-existing` preserves the draft. Check `changed` for simultaneous input changes. `hold` flags a writer, an inactive task, a path mismatch or a dependency problem. Exit 1 indicates a data or invocation error. Verify the actual permissions, other sources, revisions and current writer yourself. This command neither locks files nor resolves conflicts. See [Template Guide, 8.1](Template.md).

### 1.4　A complete save cycle

1. Run `next` to resume. A new direction can start at `Revision: G1`. Run `new gdd` when you first have a proposal you can explain. Read `spec gdd` and replace every placeholder. Leave the project unchanged for advice or read-only tasks.
2. Edit the specialist document. Check its applicable version and update date, plus Current, Baseline and Sources in `PROJECT.md`. For a task centered on a T, fill in the starting conditions before running `ready`. If work stalls, state what remains unfinished, why and how to resume.
3. Update the brief narrative, play instructions, human time estimates and untested items. Run `finish` and `check`. Work can now change hands safely. Acceptance is still pending.
4. At review, verify each actual result. Run `assess` and `review`. The fingerprint covers inputs such as registered documents, versions, relevant modes and decisions for this review. It cannot verify external reports, code changes, Unity package contents or the approver's identity. Assign a new applicable version and reassess after any material change.
5. Once the producer confirms the scope, append a row to Stage history, update the brief and save. When changing stages, save the previous conclusion first. Then update Stage, Review, Also, Revision or Version and reset Assessment to `unassessed`. Never use prior acceptance to expand the commitment.

**Example stage history**

```text
- 2026-12-29 | 4 | P1 | limited | Producer reviewed P1 and accepted only the split-control loop and restart | Human interaction untested, only one more sample authorized
```

The six columns are date, stage, version, outcome, decision-maker with rationale and scope, and gaps with the next stopping point. Outcomes are `accepted`, `limited`, `hold` or `reopen`. Append each separate confirmation after the original entry. Stages 01–03 use Revision to identify the review target. Later stages use Version. Returning to an earlier stage removes later acceptances from the current view while preserving the original history.

### 1.5　Local hooks and recovery checks

When the local client supports and trusts project hooks, `SessionStart` prompts you to resume work. If writes remain unfinished, `Stop` requests at most one continuation. Hooks cannot detect changes that were never registered or guarantee a save before an abrupt exit. No recording service runs after the client closes.

After an interruption, compare the records in `Writing` with the actual file changes before deciding whether to continue. Never clear the marker manually to bypass validation. If refreshing the brief fails, keep the original version information and report which parts are stale.

**Testing the setup.** Start a new session and run a read-only check. A new contributor should be able to locate the current build, the most recent failed approach, files reserved by the developer and the next action. Then verify that the index, handoff and brief stay synchronized during a real task.

**Resources**　[OpenAI project instructions guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md)　·　[OpenAI Hooks](https://learn.chatgpt.com/docs/hooks)　·　[Project skills](https://learn.chatgpt.com/docs/build-skills)

### 1.6　Configuration and delegation

| Configuration | Scope | Maintenance |
|---|---|---|
| `.codex/config.toml` | Agent configuration available in this project | Preset for up to 3 child threads per session. The main thread uses the client's selection. Verify which environment loads the configuration first |
| `.codex/agents/*.toml` | Role definition loaded when that name is used | Check name, description, model, reasoning effort, duties and return format. Keep `Team.md` and the list in Volume II in sync |
| `.codex/hooks.json` | Supported, trusted project sessions | Runs `node Studio/memory.cjs hook` locally. The handler matches only the project root and guards against repeated stop calls |
| `.agents/skills/unity-studio-workflow/SKILL.md` | Procedures for actual project work | Describes the order of operations. Fields and sections come from the document catalog |

Role effort levels are `low`, `medium`, `high` and `xhigh`. Context, write access and available models depend on the runtime environment. The person responsible must verify operating rules. Role descriptions cannot enforce system-level file permissions. If the client lacks delegation support, the lead agent works alone and reports who performed the work and which independent checks were unavailable.

## 02　Review and synchronization

### 2.1　How the index selects documents

Start with `Stage` and `Track` to identify primary documents. Add inherited records, `Also` references and anything required by the mode. Stages 01–03 target `Revision`, later stages target `Version`. Substitute actual IDs in the table. A primary document's `Basis` or a T's `Version` must match the current target. Check the technical baseline against the text in the index.

| Stage | Minimal track primary documents | Standard track primary documents | Shared or additional conditions |
|---|---|---|---|
| 01 | gdd | gdd | Review is -. Mode may be undecided |
| 02 | gdd | map | Review is -. Confirm the actual mode |
| 03 | baseline | arch | Review is -. Record a reproducible environment |
| 04 | One of T4, play/P1 or slice/S1 | Either play/P1 or slice/S1 | Standard also checks roadmap. Multiplayer slices or scale-up also require multi |
| 05 | T5 | T5 | Multiplayer also requires multi |
| 06 | T6 or polish/F1 | polish/F1 | Multiplayer also requires multi and results at target player count |
| 07 | release/RC1 | release/RC1 | Same multiplayer requirements as 06. Confirm actual delivery separately |

Reuse gdd from 02 and Baseline from 04. The standard track adds map from 03, arch from 04 and roadmap from 05. Checks cover the presence of additional documents, their sections, dates and applicable versions. The owner must check compatibility with the current work. `Also` holds specialist references such as `system/scoring, art`. T and D records link through their own task and decision mechanisms.

`new` and `open` register Writing first. In the last four stages, if Review is empty and the type is suitable, the tool can fill in the first match. Opening an extra specialist document or using map, arch or roadmap on the minimal track adds it to Also as appropriate. Verify what Review points to whenever you switch targets, especially from a T to a standalone playtest or from a playtest to a slice. The tool leaves an existing Review and the organization of Sources to you.

### 2.2　From starting work to review

| Operation | Automatic checks | Checks for a person or the lead agent |
|---|---|---|
| `ready T1` | Active task, starting fields, explicit D dependencies and some prerequisites | Branch state, remaining authorization, exclusive write access, devices and external dependencies |
| `finish` | Record links, decision chains and synchronization of index and brief | Original facts, change descriptions, risks and dates |
| `check` | Completion of the save cycle and agreement between registered and derived content | Actual assets, whether tests ran and whether evidence applies to this version |
| `assess ready` | Recompute the current basis and reject readiness if blockers remain | First read the originals, compare against cases and address untested items and known failures |
| `review` | List documents, gaps, restrictions and acceptance status | Evaluate the experience, check permissions and decide scope |

Use `assess failed` when required verification has failed, `assess concerns` for remaining risks and `assess unassessed` to clear the current assessment. The tool checks first for failure, then missing, stale or unassessed material, then risk and finally readiness for review. Pending decisions may restrict only the affected work. Read the restrictions alongside the conclusion.

**Version fingerprint**　Inputs include stage, track, scale-up reference, version, revision, review target, additional references, mode, multiplayer records, the text of documents or baseline consulted in this review, and key decision fields. Decision fields include ID, State, Version, Choice, Impact, Evidence, Action and Supersedes. The fingerprint does not comprehensively cover original acceptance text, brief narratives, arbitrary unregistered files, Unity project changes or external packages. Save edited documents, check the actual evidence and reassess. Even an unchanged fingerprint may require another device test.

### 2.3　Status updates and history

1. Tasks follow `active → review → done`. Set a blocked task to `blocked` and restore its actual status when cleared. `Active` includes every T that is not done. `Pending` lists proposed D records. Use `Latest` only to find recent tasks.
2. `finish` computes report content, writes `brief/brief.json`, `brief/Brief.html` and `PROJECT.md` in that order, then checks them again. On success, Writing returns to `-`. Saving spans multiple files, so inspect the workspace after an interruption.
3. Append six columns to stage history in date order. Use one digit from 1 to 7 for the stage. Avoid vertical bars within columns. The last valid row for each stage takes precedence. Adding an entry for an earlier stage preserves later acceptances in history but requires rebuilding the current view. The minimal track allows 02 and 03 to lack separate records. Address any existing holds or reopenings. From 04 onward, limited acceptance cannot support advancement.
4. For limited acceptance, specify the accepted scope, remaining gaps, operating limits and stopping point. Keep the same D number after proposing a decision. For a complete replacement, set the old record to superseded and point the single effective successor's Supersedes at its ID. Cycles are forbidden. At most one effective decision across scale-up and revocation can be accepted.

### 2.4　Brief inputs and multiplayer criteria

Maintain a verifiable narrative in `brief/brief.json`. The original template uses Chinese by default. `finish` derives stage and version from the index, asks and history from D records, and reviews and workflow from the assessment and stage history. Merge the examples below into existing input. Never use the teaching flag `sample: true` for project saves.

```json
{
  "changes": ["Old requests no longer change the score in a new round."],
  "time": [{"name":"Check restart","when":"Both clients available","min":5,"max":10}],
  "wait": "Second device and partner",
  "areas": [{
    "area":"Scoring", "owner":"Gameplay engineer", "state":"待验收",
    "done":"Duplicate submissions score once per round", "next":"Check send order on restart",
    "evidence":"T3 · V5 · logs from both clients", "gap":"Separate machines untested"
  }]
}
```

Record human time in nonnegative whole minutes per item. List waiting separately. Use `null` for unknown time and `[]` when no human action is needed. If a decision is pending and no time entry exists, synchronization may change an empty array to unknown. Area states are 受阻 (blocked), 待验收 (awaiting acceptance), 进行中 (in progress), 待开始 (pending) and 已验收 (accepted). Acceptance requires evidence.

```json
{
  "multi": {
    "minimum":2, "target":4, "people":1, "bots":1, "rounds":2,
    "need":"Two people control different roles, then switch roles and retest.",
    "tech":{"version":"V5","result":"通过","id":"T3","note":"Two local processes agree."},
    "human":{"version":"V5","result":"未测","id":"","note":"Only one human present."},
    "scale":{"version":"V5","result":"未测","id":"","note":"Target environment with four players untested."}
  }
}
```

Observation states are 通过 (passed), 失败 (failed), 未测 (untested) and 待复核 (pending review). A pass requires a matching version, traceable ID and explanation. minimum must be at least 2 and target at least minimum. Count distinct humans in one valid session, recording required roles and a positive round count. Multiplayer slices or scale-up in 04 and reviews from 05 require technical verification and a test with the minimum number of humans. From 06, also reach the target player count and pass in the target environment. Recheck results and counts when changing versions. Never add participants from separate sessions.

**Two meanings of scale**　`multi.scale` records tests at target player count. `Scale` in `PROJECT.md` records batch production authorization and normally contains `-`. It must point to an accepted D with Action set to scale. In 04, link to the slice version under review. From 05, link to the currently valid accepted version from 04. Manually confirm that this was the approved sample, check remaining allowance and verify rework limits. The tool neither deducts quantities automatically nor grants release permission.

## 03　Document specifications at a glance

### 3.1　Format and maintenance responsibilities

**Conventions**　Use UTF-8 for every document. Keep filenames and keys stable. Write prose in English or Chinese and preserve original commands, errors, version numbers and quoted approvals verbatim. Only the lead agent writes official records. Roles listed below supply the content.

**Specialist documents**　Start with one `Basis: applicable-version` and one `Updated: YYYY-MM-DD`. Keep the generated level-two headings exactly as written. English translations below explain the Chinese headings. A sentence or small table per section is enough. Use Revision for the design, systems index, architecture and roadmap baseline. Identify experiments, playtests, samples, polish passes and candidates by actual ID. For unknowns, state the gap, impact and retest method. Filling in fields cannot establish a pass for an untested claim.

**References**　The agent replaces `{id}` in commands with an actual ID, as in `play/P1` or `system/scoring`. Specialist IDs contain 1–48 ASCII letters, digits, hyphens or underscores and start with a letter or digit. Avoid reserved device names. T and D IDs use only the uppercase letter followed by digits. Keep IDs unique across workspaces and never infer the stage from the number. Append retries of the same experiment and keep originals when recording separate evidence for a new version.

**Index and permissions**　`Review` identifies the current target. `Also` lists only additional documents required for this review, separated by ASCII commas. Use `-` for no references. Register new documents in Sources. Use `open` before editing a draft and write in the original file. Formal authorization requires an original source. Never infer dates or approval boundaries from model judgment. The template checks only registered documents.

**Existing projects**　Keep equivalent originals. Migrate section by section to the standard structure or list old paths in Sources and verify them manually. Scripts recognize only the prescribed paths and formats. Report unmigrated projects as unassessed by the tools. Never create empty duplicates to bypass checks.

### 3.2　Project index (index)

**Location**　`PROJECT.md`　·　**Contributor**　Lead agent

**When to use**　Present from the start. When resuming, read only this page and relevant documents.　**Read first**　Actual workspace, applicable rules, valid confirmations and latest evidence.

**Format**　Fixed keys and five short sections focused on current facts and document paths.

```bash
node Studio/memory.cjs spec index
```

| Field or section | Required content and conditions |
|---|---|
| `Stage` | Stage number 1–7. Keep work position separate from acceptance status. |
| `Revision` | Current design or architecture baseline ID, such as G1. Use - until established. |
| `Version` | Current reproducible experiment or build ID. Use 未构建 (not built) if none exists. |
| `Review` | Use - for 01–03. For 04 use play/P1 or slice/S1, or T4 on the minimal track. Use T5 for 05. For 06 use polish/F1, or T6 on the minimal track. For 07 use release/RC1. IDs are examples. |
| `Also` | Additional required references for this review, such as art, system/score. Use - for none. |
| `Assessment` | unassessed or a status of failed, concerns or ready with the document fingerprint written by assess. Reset for a new review. |
| `Active` | List of unfinished T records. |
| `Pending` | List of D records awaiting decisions. |
| `Latest` | Last T in the Writing list at completion of this save cycle. Keep the previous value if there is no T. |
| `Writing` | IDs of writes in progress, including T, D and specialist references. |
| `Direction` | Known direction and unproven assumptions, with a link to the GDD. |
| `Current` | Current result, owner, boundaries, evidence, items reserved for people, next step and stopping conditions. |
| `Baseline` | Repository root, Unity root, environment versions, branch or snapshot and verified entry points. |
| `Sources` | Current rules, effective decisions and document paths. For legacy master lists, include path, section and original ID. |
| `Stage history` | Append by date with stage, version, outcome, source and approved scope, gaps and stopping conditions. |
| `Track` | minimal or standard. Default to minimal. Choose based on cross-system dependencies and delivery risk. |
| `Scale` | Use - until requesting batch production. To scale up, point to a valid D and verify the actual approval and evidence. |

**Updates**　Update when objectives, versions, scope, dependencies, acceptance or handoff change.

**Avoid**　Long logs, detailed long-term plans, raw assets, complete requirements or a full decision archive.

**Example**　Stage is 4, Version is P2 and Review is play/P2. Results from the previous build P1 are for reference only.

### 3.3　Task handoffs and production batches (task)

**Location**　`Docs/Handoffs/{id}.md`　·　**Contributor**　Lead agent

**When to use**　Work that can be paused, retested or delegated independently. On the minimal track, prototype, production and polish can each reuse a single T.　**Read first**　PROJECT, relevant rules and D records, actual baseline and changes to take over.

**Format**　Fixed single-line English keys and a Timeline. Keep the same T after a failure or reply.

```bash
node Studio/memory.cjs spec task
node Studio/memory.cjs open T4
```

| Field or section | Required content and conditions |
|---|---|
| `ID` | T followed by digits, matching the filename. |
| `State` | active, blocked, review or done, reflecting actual progress. |
| `Updated` | Last save date in YYYY-MM-DD format. |
| `Version` | Build or prototype under test. Use 未构建 (not built) until created. |
| `Owner` | Integration lead and necessary collaborators. |
| `Goal` | One observable outcome in one sentence. |
| `Scope` | Scope, exclusions, permitted paths and paths reserved for people. |
| `Criteria` | Expectations, counterexamples, dependencies and stopping conditions. During polish, list commitments to keep and limits on cuts. |
| `Baseline` | Commit or snapshot, last successful version and entry point. |
| `Worktree` | Branch, directory, staging status, uncommitted changes and untracked files. |
| `Changes` | Actual paths changed and impact. Include quantity and unit cost for production batches. |
| `Checks` | Entry point, environment, expectations, results, regressions, untested cases and evidence. During polish, check each commitment and the entire flow. |
| `Attempts` | Failed attempts and reasons. Explicitly state when none occurred. |
| `Risks` | Gaps, blockers, remaining effort and conditions for review. |
| `Decisions` | Standalone D file IDs separated by ASCII commas. Use - for none. |
| `Next` | First reproducible action for the next contributor and the next stopping point. |
| `Recovery` | Specific restore point, rollback steps and verification entry point. |

**Updates**　Update after interruptions, failures, handoffs, evidence changes, merges, blockers and deliveries. Keep completed files.

**Avoid**　Chat transcripts, full logs, unverified completion claims, duplicate GDD content or granting permission on the producer's behalf.

**Example**　T6 adds just one room. Both old and new rooms must restart. The old room failed regression testing, so the task remains blocked.

### 3.4　Formal decisions and specific authorizations (decision)

**Location**　`Docs/Decisions/{id}.md`　·　**Contributor**　Lead agent records the decision, actual decision-maker confirms it

**When to use**　A choice affects several tasks, carries high costs or needs traceable authorization. Update rules directly for ordinary clarifications.　**Read first**　Current rules, latest explicit response, related decisions and subsequent amendments.

**Format**　Fixed single-line keys and a Timeline. Resolve a proposal under its original ID.

```bash
node Studio/memory.cjs spec decision
node Studio/memory.cjs open D01
```

| Field or section | Required content and conditions |
|---|---|
| `ID` | D followed by digits, matching the filename. |
| `State` | proposed, accepted, rejected or superseded. |
| `Date` | Date of the current state in YYYY-MM-DD format. |
| `Version` | Applicable design revision or build. Tie scale-up and external delivery to a specific version. |
| `Title` | One independently reversible question or authorization. |
| `Options` | Viable options, costs and consequences of keeping the status quo. |
| `Choice` | Recommendation for a proposal. Actual choice and limits for a resolved decision. |
| `Reason` | Basis for the trade-off and why the alternative was declined. |
| `Impact` | Affected content, restrictions, risks and consequences of leaving the decision open. |
| `Revisit` | Signals for reassessment or conditions that invalidate the decision. |
| `Owner` | Actual decision-maker. Name the producer for specific authorizations. |
| `Evidence` | Exact words or a traceable explicit source. Mark pending confirmation honestly. |
| `By` | Latest safe decision point. For a resolved decision, record the point at the time. |
| `Action` | decision, scale, revoke or release for an ordinary decision, scale-up, withdrawal of scale-up or specific delivery authorization, respectively. |
| `Supersedes` | ID of the D fully replaced, or - for none. Record partial changes in both Timelines. |

**Updates**　Preserve the original basis when resolving, rejecting, revising or withdrawing. Recheck affected tasks and tests.

**Avoid**　A separate record for every exchange, taking silence as consent or treating general permission as authorization for spending or external transfer.

**Example**　D02 permits only two more rooms based on sample V5. Review again if rework per room exceeds the agreed limit.

### 3.5　Producer brief (brief)

**Location**　`brief/brief.json`　·　**Contributor**　Lead agent

**When to use**　A blank page exists initially. Refresh it for meaningful progress, decisions, risks or acceptance.　**Read first**　Stage history, T and D records, runtime evidence and human participation needed next.

**Format**　UTF-8 JSON input generates the offline Brief.html. See brief/README.md for field conventions.

```bash
node Studio/memory.cjs spec brief
```

| Field or section | Required content and conditions |
|---|---|
| `name` | Short game title. |
| `mode` | 待定 (undecided), 单人 (single-player), 同机多人 (local multiplayer), 实时联网 (real-time online) or 异步多人 (asynchronous multiplayer). |
| `date` | Date the facts were checked. Initially, 待更新 (pending update) is allowed. |
| `summary` | One sentence covering the result and most important limitation. |
| `goal` | What to observe during this review. |
| `time` | Personal time range and trigger conditions. Use null if unknown. |
| `wait` | Optional. Conditions for waiting on equipment, participants or external receipts. |
| `areas` | Status, outcome, evidence, gap, owner and next step by area. |
| `changes` | Key differences from the previous version. |
| `try` | Playtest entry point and instructions. Explain why if still unplayable. |
| `next` | Next action, decisions needed and stopping conditions. |
| `multi` | Multiplayer only. Roles, human players, rounds and evidence for technical behavior, interaction and target scale. |
| Derived fields (`生成字段`) | finish synchronizes stage, version, asks, history, reviews and workflow. Keep their sources. |

**Updates**　Update at stage transitions, build changes, blockers, acceptance, revocation and changes to untested status.

**Avoid**　Line-by-line logs, private workspace details, unconfirmed percentages, calendars, tokens or hiding risks that affect judgment.

**Example**　The build runs. Human cooperation remains untested. Allow 15–25 minutes for a short two-player test once the partner arrives.

### 3.6　One-page game design (gdd)

**Location**　`Docs/Design/GDD.md`　·　**Contributor**　Game designer

**When to use**　Start in Stage 01 when you can describe a loop. Mark it as a draft while direction remains open.　**Read first**　Confirmed constraints, target devices and key decisions.

**Format**　One page, five short sections and one counterexample.

```bash
node Studio/memory.cjs spec gdd
node Studio/memory.cjs new gdd
```

| Level-two heading | Required content and conditions |
|---|---|
| Players and setting (玩家与场景) | Who plays, on what platform, in which mode and with what expectations? Specify the minimum roles required for interaction. |
| One choice (一次选择) | What players see in the first minute, their goal, actions A and B, the cost of each and immediate feedback. |
| Loop and ending (循环与结局) | How the next choice changes, when players succeed, fail or finish, how they restart and what motivates replay. |
| Scope and boundaries (范围与边界) | Separate confirmed commitments, experiences to avoid and exclusions for this round. Include necessary rules, unknowns and the shortest production sequence. |
| Counterexample and experiment (反例与实验) | An observable result that would disprove the idea, the cheapest test, stopping signals and commitments requiring confirmation. |

**Updates**　Revise when choices, player goals or core feedback change. Identify any earlier conclusions invalidated by new rules.

**Avoid**　Long lore, complete item or balance tables, class diagrams, chat transcripts and unconfirmed commitments.

**Example**　Two players share a door. If one can always pass alone without looking at the partner, the cooperation hypothesis fails.

### 3.7　Systems index (map)

**Location**　`Docs/Design/Systems.md`　·　**Contributor**　Systems designer

**When to use**　Stage 02 on the standard track or when rules begin to share state.　**Read first**　One-page design, main counterexamples and unresolved gameplay questions.

**Format**　One systems table and one call chain. Link detailed rules to their own pages.

```bash
node Studio/memory.cjs spec map
node Studio/memory.cjs new map
```

| Level-two heading | Required content and conditions |
|---|---|
| Player flow (玩家路径) | For one action, describe visible information, input, resolution and consequences. |
| Systems and dependencies (系统与依赖) | One row per system with purpose, inputs, outputs, dependencies, state owner and rule reference. Identify implicit restart or failure paths. |
| Order and conflicts (顺序与冲突) | Implementation order, circular dependencies, shared state conflicts and suggested breakdowns or experiments. |
| Key counterexample (关键反例) | Most important boundary, expected result, disconfirming signal and where to recheck. |

**Updates**　Check dependencies whenever systems are added, combined, cut, reordered or assigned to a different owner.

**Avoid**　Every class and interface, unrelated future systems and duplicate copies of complete rules.

**Example**　Input selects a door. Opening the gate changes passability. Passage creates a delivery request. Scoring accepts a valid delivery only once.

### 3.8　Technical architecture (arch)

**Location**　`Docs/Technical/Architecture.md`　·　**Contributor**　Architect

**When to use**　Stage 03 on the standard track or when ownership spans systems, networking or persistence is needed, or dependencies become irreversible.　**Read first**　Experiment constraints, prototype, actual Unity version and package lock, and key D records.

**Format**　One complete data flow and a table of boundaries with verification and rollback entry points.

```bash
node Studio/memory.cjs spec arch
node Studio/memory.cjs new arch
```

| Level-two heading | Required content and conditions |
|---|---|
| Constraints and trade-offs (约束与取舍) | Target platforms, Unity and package versions, performance limits, prototypes kept or discarded, rationale and major D records. |
| One data flow (一次数据流) | Trace input through validation, state, presentation, storage and restart. Include failure handling and asynchronous ordering. |
| Boundaries and dependencies (边界与依赖) | Modules, sole writer, interfaces, allowed dependency directions and scene and prefab owners. |
| Verification and recovery (验证与恢复) | Test entry point, build or debugging method, compatibility or migration, rollback point and reassessment conditions. |

**Updates**　Update when dependencies, state write authority, event timing or persistence formats change. Identify affected tests.

**Avoid**　Unverified framework lists, copies of every class, assumptions about distant platforms, line-by-line implementation and complete experiment histories.

**Example**　Input signals a delivery attempt. The rules layer awards points once. The UI displays the result. Restart clears the round registry.

### 3.9　Prototype and playtest records (play)

**Location**　`Docs/Development/Playtests/{id}.md`　·　**Contributor**　Playtest researcher

**When to use**　A standalone playtest in Stage 04 or a later independent observation.　**Read first**　Relevant GDD passages, previous experiment, entry point and devices, and last counterexample.

**Format**　One page per study round. Start with the plan and separate observations from interpretation in columns or sections.

```bash
node Studio/memory.cjs spec play
node Studio/memory.cjs new play/P1
```

| Level-two heading | Required content and conditions |
|---|---|
| Goal and entry point (目标与入口) | One research question, observable measures, scene or build path, controls, ending and restart steps. |
| Participants and method (参与与方法) | Devices, roles, distinct human players, bots, split controls, rounds and prompts. If no humans participated, state the substitute method. |
| Runtime evidence (运行证据) | Record functional results, locations of actual gameplay screenshots or recordings, camera and UI readability, and exported build tests separately. Identify gaps. |
| Behavioral observations (行为观察) | Log actions, visible consequences and counterexamples by time. Anonymous roles are sufficient. |
| Interpretation and retest (解释与复测) | Possible and competing explanations, conclusions the evidence cannot support, the single change to make next and what to observe. |

**Updates**　Append comparable rounds after changing gameplay, input, camera or participant mix. Create a new record for a different version or research goal.

**Avoid**　Only a fun score, leading questions, treating scripts as new players, raw personal information or passing concept art off as gameplay.

**Example**　Before the second door opened, the carrier turned back and waited six seconds. The reason remains unclear. Change only the door prompt next round.

### 3.10　Delivery roadmap and near-term tasks (roadmap)

**Location**　`Docs/Development/Roadmap.md`　·　**Contributor**　Lead agent

**When to use**　Preparing for production in Stage 04 on the standard track. Minimal projects record the sequence in the GDD.　**Read first**　GDD scope, architecture, outstanding risks, producer authorization and sample costs.

**Format**　A milestone table and up to two detailed cards. Move execution details into a T once work starts, retaining a summary and reference.

```bash
node Studio/memory.cjs spec roadmap
node Studio/memory.cjs new roadmap
```

| Level-two heading | Required content and conditions |
|---|---|
| Milestones (里程碑) | List playable results in order through delivery, with prerequisites, verification criteria, possible cuts if a check fails and freeze conditions. |
| Current card (当前卡) | One player-visible result, scope and exclusions, owner, writable and reserved paths, dependencies, demo entry point, acceptance and recovery. |
| Next card (下一张卡) | Include the same details and a trigger. Until authorized, list only a candidate. Explain why there is no next card for a final batch. |
| Risks and scope (风险与范围) | Remaining risks, points requiring producer decisions, authorization limits and affected milestones. |

**Updates**　Update after delivery, cuts, blockers, withdrawal or ownership changes. Retain only versions and result links for completed batches.

**Avoid**　Day-by-day schedules, unsupported percentages, endless task trees, one ticket per file or invented long-term person-day commitments.

**Example**　Finish one room with a working restart. Check readability before considering a second layout. The two cards cannot edit a shared scene concurrently.

### 3.11　Vertical slice review (slice)

**Location**　`Docs/Development/Slices/{id}.md`　·　**Contributor**　Lead agent and art director

**When to use**　Stage 04 when demonstrating repeatable quality, proving a reusable pipeline or requesting scale-up.　**Read first**　Current roadmap card, system and art specifications, playtest observations and performance budget.

**Format**　One page per build or representative revision, with a quality comparison and a cost table.

```bash
node Studio/memory.cjs spec slice
node Studio/memory.cjs new slice/S1
```

| Level-two heading | Required content and conditions |
|---|---|
| Sample and entry point (样段与入口) | Explain how it represents the hardest part to reproduce. Include version, platform, entry point, controls, goals and exclusions. |
| Quality comparison (品质对照) | For gameplay and feel, visuals and UI, audio feedback, performance and recovery, give the target, measurement, evidence and deviation. |
| Playtests and limits (试玩与局限) | First play and replay, target participants and actual observations. Separate technical, interaction and target-scale checks in multiplayer. |
| Unit cost (单位成本) | Break out setup, per-item work, integration, rework, verification, waiting and external expenses. Note sample size and uncertainty. |
| Disposition and limits (处置与上限) | Rework or proposed batch, quantity cap, recheck conditions and corresponding records. Cite a D for formal authorization or state that none exists. |

**Updates**　Review again after changes to target quality, core feedback, camera, critical pipeline or material costs. Start a new record for a new build.

**Avoid**　Concept images in place of device tests, hiding rework in total time, approving scale-up on technical success alone or recording only satisfaction.

**Example**　One sample took 45 minutes to make, 12 to integrate and 18 to rework. The minimum group of human players was unavailable, so keep production at one item.

### 3.12　Scope reduction and polish checklist (polish)

**Location**　`Docs/Development/Polish/{id}.md`　·　**Contributor**　Lead agent and independent reviewer

**When to use**　Stage 06 on the standard track or when cuts and polish involve several trade-offs.　**Read first**　Commitments to keep, implementation, playtests, performance, authorization limits and open issues.

**Format**　A gap table and retest table for the version being frozen.

```bash
node Studio/memory.cjs spec polish
node Studio/memory.cjs new polish/F1
```

| Level-two heading | Required content and conditions |
|---|---|
| Commitments and gaps (保留与差距) | Compare the GDD against implementation item by item. Mark each as met, missing, broken or untested and provide version and evidence. |
| Cuts and freeze (删减与冻结) | Proposed cuts, savings, player impact, confirmation source and freeze boundaries. Wait for confirmation before acting. |
| Blockers and polish (阻断与打磨) | Severity, owner, fix order, performance, control feedback, accessibility and suitability for target languages. |
| End-to-end retest (全程复测) | Launch, full round, restart, key regressions, target devices and player counts, reproduction steps, remaining risks and candidate recommendation. |

**Updates**　Recheck impact and record retests after cuts, freezes, fixes or changes to the candidate baseline.

**Avoid**　Automatically cutting commitments, hiding blockers behind percentages, adding features under the guise of fixes or drawing performance conclusions without measurements.

**Example**　Keep door-opening feedback. Cutting the new decorative theme is a proposal pending producer confirmation. Attach the low-end device frame-time retest report.

### 3.13　Candidate and delivery records (release)

**Location**　`Docs/Release/{id}.md`　·　**Contributor**　Build and release engineer

**When to use**　One record per immutable candidate at Stage 07. Keep the original after delivery, rollback or hotfix.　**Read first**　Frozen scope, build configuration, authorization, compatibility and recovery, open defects and asset origins.

**Format**　A checklist and evidence index. Store artifacts, credentials and original reports separately.

```bash
node Studio/memory.cjs spec release
node Studio/memory.cjs new release/RC1
```

| Level-two heading | Required content and conditions |
|---|---|
| Candidate identity (候选身份) | Commit or recoverable snapshot, working tree cleanliness, Unity and package lock, configuration, platform, build number, immutable artifact location and checksum. |
| Verification matrix (验证矩阵) | Devices and actual packages, clean installation, upgrade, full loop, restart, save compatibility, performance, target scale and regression evidence. |
| Distribution conditions (分发条件) | Frozen scope, release notes, asset and font sources, platform requirements, applicable privacy and rating checks, and open items. |
| Risks and rollback (风险与回退) | Known issues, impact, blockers, basis for exceptions, owner, rollback triggers, recovery version and rehearsal results. |
| Acceptance and authorization (签收与授权) | Candidate outcome, actual decision-maker and source. For internal delivery, upload, store submission and public release, separately state the authorized scope or lack of permission. |
| Delivery and maintenance (交付与维护) | Internal archive or actual channel, time, receipt, post-delivery smoke test, monitoring and support owners, hotfix process. If pending, give status and plan. |

**Updates**　Create a new candidate whenever the artifact or dependencies change. Keep old results and specify retest scope. Append actual receipts and checks after delivery.

**Avoid**　Keys, tokens, signing files, unauthorized assets, equating a successful build with release or overwriting old candidates.

**Example**　RC2 is tied to a commit and build number. Internal archiving was accepted. Store submission remains unauthorized. If the upgrade fails, restore a compatible copy of RC1.

### 3.14　Risk experiment (trial)

**Location**　`Docs/Technical/Experiments/{id}.md`　·　**Contributor**　Architect or systems designer

**When to use**　A risk could change direction. Define the failure threshold first. Record paper exercises directly in the GDD.　**Read first**　Relevant GDD hypothesis, available environment, known constraints and related T records.

**Format**　One experiment sheet per independent hypothesis. Append retests on the same page.

```bash
node Studio/memory.cjs spec trial
node Studio/memory.cjs new trial/X1
```

| Level-two heading | Required content and conditions |
|---|---|
| Question and criteria (问题与判据) | One risk to test, alternative explanations, thresholds set in advance and the latest point at which to stop. |
| Method and environment (方法与环境) | Materials or devices, version, input, control, repetitions, reproduction steps and actual cost. |
| Results and evidence (结果与依据) | Expectations, observations, failure samples and evidence locations. List untested items and reasons separately. |
| Conclusion and limits (结论与边界) | Adopt, retry or abandon. State applicability, invalidation conditions, next action and what to clean up or keep. |

**Updates**　Append a round and qualify conclusions when devices, packages, protocols, key rules or controlled variables change. Use a new ID for a new hypothesis.

**Avoid**　Rewriting success thresholds afterward, full architecture, using simulations to draw conclusions about human experience or deleting failures.

**Example**　Send the same delivery request twice in succession. More than one payout is a failure. This experiment does not test human pacing.

### 3.15　System rules (system)

**Location**　`Docs/Design/Systems/{id}.md`　·　**Contributor**　Systems designer

**When to use**　Two tasks depend on the same stable rule or a single rule already affects victory and fairness.　**Read first**　GDD, effective D records, neighboring systems and existing tests.

**Format**　One page per system. Include a state transition table or formula with input and output examples.

```bash
node Studio/memory.cjs spec system
node Studio/memory.cjs new system/scoring
```

| Level-two heading | Required content and conditions |
|---|---|
| Goals and boundaries (目标与边界) | Player intent, dependencies and behavior explicitly out of scope. |
| State and rules (状态与规则) | Inputs, conditions, writer, order, result, failure and reset. Give units, precision, limits and defaults for numbers. |
| Examples and counterexamples (示例与反例) | At least one verifiable input and output pair each for normal, boundary and failure cases. |
| Evidence and review (依据与复查) | Verification entry point, metrics, related D records, trial values and conditions for reconsideration. |

**Updates**　Update examples and test cases when scoring, formulas, identity or order change.

**Avoid**　Repeated global explanations, complete implementations or unverified claims about balance.

**Example**　Count each item once per round. A retry should score 0. The first submission in a new round should score 1.

### 3.16　Multiplayer interaction and state (multi)

**Location**　`Docs/Technical/Multiplayer.md`　·　**Contributor**　Network engineer and playtest researcher

**When to use**　In Stage 01, record roles only in the GDD and brief. Create this document when technical dependencies appear and complete it before formal multiplayer production.　**Read first**　Interaction hypothesis, controls, technical experiments and version constraints.

**Format**　Roles and authority table, critical event sequence and verification table by layer.

```bash
node Studio/memory.cjs spec multi
node Studio/memory.cjs new multi
```

| Level-two heading | Required content and conditions |
|---|---|
| Interaction hypothesis (互动假设) | Minimum group of humans, information available to each, how they influence one another's choices, target scale and failure signals. |
| Identity and authority (身份与权属) | Input ownership, visible information, sole authority, legal event order and synchronization or handoff method. |
| Failure matrix (故障矩阵) | By mode, cover conflicts, local device switching, latency, disconnection, reconnection, timeout, duplicates and recovery. |
| Verification by layer (分层验证) | For rules, technical behavior, minimum human interaction and target scale, list conditions, version, evidence and conclusions still unsupported. |

**Updates**　Retest affected layers after changes to player count, identity, protocol, timing windows or authority.

**Avoid**　Assuming every mode needs a server, counting multiple instances as multiple people or using bots to infer willingness to socialize.

**Example**　Local play requires two distinguishable input sources. Real-time online play requires reconnection testing. Asynchronous turns require tests for duplicate and late submissions.

### 3.17　Art and sample standards (art)

**Location**　`Docs/Art/ArtBible.md`　·　**Contributor**　Art director

**When to use**　First sample, commission across workspaces or visuals that directly affect choices.　**Read first**　Target camera, character recognition tasks, device budget and licensed materials.

**Format**　One benchmark card and paths to comparison images from the actual camera.

```bash
node Studio/memory.cjs spec art
node Studio/memory.cjs new art
```

| Level-two heading | Required content and conditions |
|---|---|
| Visual targets (视觉目标) | Recognition distance, actual camera, interaction hierarchy, positive and negative style examples and sources. |
| Production specifications (制作规格) | 2D pixel scale or 3D metric units, axes, pivot, materials, textures, animations and performance budget. |
| Delivery interface (交付接口) | Sample ID, source and candidate locations, naming, import settings, collisions, placeholders and replacement method. |
| Sample review (验样方法) | Runtime scene, comparison screenshots, readability and performance, deviations, retest conditions and acceptance reference. |

**Updates**　Review the sample again after changes to visuals, scale, render pipeline, camera, lighting or budget.

**Avoid**　Style keywords alone, large collections of references, assumed upload permission or offline renders in place of gameplay images.

**Example**　Compare silhouettes and interaction buttons at the same distance under the same lighting. Confirm quantity once the first item is readable.

### 3.18　Asset ledger (assets)

**Location**　`Docs/Art/Assets.md`　·　**Contributor**　Asset manager

**When to use**　Before the first in-house, generated or external asset intended for retention enters the project. Include audio, fonts and plugins.　**Read first**　Sample specifications, source terms, license evidence and actual import state.

**Format**　One row per source or group of assets with the same version and rights. Record only controlled locations for external evidence.

```bash
node Studio/memory.cjs spec assets
node Studio/memory.cjs new assets
```

| Level-two heading | Required content and conditions |
|---|---|
| Inventory and source (清单与来源) | ID, type, author or tool, source location, source version, changes and owner. |
| Permitted use (使用范围) | Location of rights evidence, applicable channels, attribution, restrictions, expenses and open questions. |
| Integration and replacement (接入与替换) | Source, export, project path and GUID, scene references, budget and rollback after replacement. |
| Verification status (核验状态) | Candidate, integrated, accepted or quarantined, with build, recheck method and evidence. |

**Updates**　Recheck when source, license, batch, GUID, channel or version changes. Quarantine candidates with uncertain rights.

**Avoid**　Access tokens, complete purchase receipts, large files or unconfirmed commercial-use claims.

**Example**　The export for A3 can be replaced while retaining its original GUID in the project. Keep it in the candidate area until permission is verified.

### 3.19　Interface and controls (ux)

**Location**　`Docs/Design/Interaction.md`　·　**Contributor**　UI and level designers

**When to use**　Multiple inputs, complex interface states, extensive guidance, accessibility issues or localization risks arise.　**Read first**　Player tasks, target screens and devices, system state and unguided playtests.

**Format**　Critical path state table with links to wireframes or screenshots from actual devices.

```bash
node Studio/memory.cjs spec ux
node Studio/memory.cjs new ux
```

| Level-two heading | Required content and conditions |
|---|---|
| Entry and task (入口与任务) | Starting point, successful action, exit path, user role and device. |
| States and feedback (状态与反馈) | Input, focus, feedback and cancellation path for normal, empty, waiting, failure and recovery states. |
| Constraints and tests (约束与实测) | Dimensions, safe areas, contrast, alternative cues, languages and input methods. Include version, runtime evidence and gaps. |

**Updates**　Run regression tests after changes to interaction, language, resolution or input method.

**Avoid**　Static mockups instead of flows, color as the only cue or conclusions about untested controls.

**Example**　When a controller disconnects, focus moves to Reconnect. Cancel returns to the pause screen. Test small screens and long text separately.

### 3.20　Persistence and compatibility (save)

**Location**　`Docs/Technical/Save.md`　·　**Contributor**　Architect

**When to use**　Before first saving long-term progress or introducing an irreversible data format.　**Read first**　Architecture, historical samples, target platform restrictions and key decisions.

**Format**　Version table, legacy samples and recovery steps.

```bash
node Studio/memory.cjs spec save
node Studio/memory.cjs new save
```

| Level-two heading | Required content and conditions |
|---|---|
| Boundaries and format (边界与格式) | Fields and versions, sole writer, save timing, slots and minimization of sensitive data. |
| Migration and failure (迁移与失败) | Compatibility range, conflict rules, interruptions, corruption, backup, recovery and downgrade limits. |
| Verification samples (验证样本) | Anonymized legacy saves, empty saves, abnormal interruptions, expected and actual results, version and evidence. |

**Updates**　Retest after changes to fields, storage location, conflict rules or version migration.

**Avoid**　Actual player data, credentials or promises of migration without a recovery method.

**Example**　Use the default volume if v1 lacks that field. Keep a backup of corrupt samples and offer recovery.

### 3.21　Content and level specifications (content)

**Location**　`Docs/Design/Content/{id}.md`　·　**Contributor**　Level or systems designer

**When to use**　Before repeating production of similar levels, quests, dialogue or numerical content.　**Read first**　Accepted sample, rules, text and asset budgets.

**Format**　One reproducible passing sample, a constraints table and a counterexample.

```bash
node Studio/memory.cjs spec content
node Studio/memory.cjs new content/room
```

| Level-two heading | Required content and conditions |
|---|---|
| Sample and purpose (样本与目的) | Passing sample, player behavior, difficulty or narrative function and constraints. |
| Data and dependencies (数据与依赖) | Fields, units, ranges, prerequisites, downstream dependencies, identifiers, references, text keys and version. |
| Acceptance and spot checks (验收与抽查) | Positive and negative cases, coverage, actual cost, batch limit and failure handling. |

**Updates**　Update after changes to pacing, format, budget or benchmark and spot-check earlier content.

**Avoid**　Complete level sets, lengthy story drafts, one decision per item or unapproved production targets.

**Example**　Introduce only one new action in a tutorial room. Retest restart and low-resolution prompts in existing rooms.

### 3.22　Defects and residual risks (issues)

**Location**　`Docs/Development/KnownIssues.md`　·　**Contributor**　Tester and lead agent

**When to use**　A reproducible defect persists across tasks or a risk could affect the next review. An existing tracker can serve as the source.　**Read first**　Failure evidence, reproduction scenario and affected tasks.

**Format**　One row or short section per item, ordered by blocking impact and retest status.

```bash
node Studio/memory.cjs spec issues
node Studio/memory.cjs new issues
```

| Level-two heading | Required content and conditions |
|---|---|
| Open items (开放项) | ID, type, impact, severity, version, owner and scope blocked. |
| Reproduction and evidence (复现与证据) | Minimal steps, frequency, expected and actual results, log location and workaround. For risks, state the trigger. |
| Resolution and review (处理与复查) | Status, fix reference or basis for acceptance, retest version, result and reopening conditions. |

**Updates**　Update the original item on reproduction, assignment, fix, retest or acceptance of residual risk.

**Avoid**　Copying full logs, ideas awaiting discussion, closing without a retest or silently deleting entries.

**Example**　I4 triggers twice on restart. The fix commit is available, but the target device has not been retested. Status remains pending verification.

### 3.23　Verification matrix (qa)

**Location**　`Docs/Development/Verification/{id}.md`　·　**Contributor**　Test designer

**When to use**　Multiple platforms, versions, multiplayer combinations or repeated high-risk regressions make coverage difficult to explain in one T.　**Read first**　System invariants, user flows, past regressions and platform constraints.

**Format**　One row per risk. Reuse script and report locations.

```bash
node Studio/memory.cjs spec qa
node Studio/memory.cjs new qa/Q1
```

| Level-two heading | Required content and conditions |
|---|---|
| Scope and thresholds (范围与门槛) | High-risk behaviors, priority, samples and environments, entry and exit criteria. |
| Cases and results (用例与实测) | ID, input, expected and actual results, device, repetitions, duration, counts of passed, failed and skipped tests, and evidence path. |
| Gaps and regression (缺口与回归) | Reasons for skipped tests, blocking impact, retest scope and owner. Link defects and the corresponding T. |

**Updates**　Invalidate affected rows when risk, devices or versions change. Preserve original results.

**Avoid**　Reporting only a pass rate, counting unrun tests as successes or treating emulators as physical devices.

**Example**　Q4 on V7 passed in the editor. The target device was unavailable, so the assessment remains open.

### 3.24　Platform and operational requirements (delivery)

**Location**　`Docs/Release/Distribution.md`　·　**Contributor**　Build and release engineer

**When to use**　Address this early when platform restrictions, stores, account services, external data, subscriptions or ongoing operations enter scope.　**Read first**　Actual channel rules, service boundaries, data flows and budget.

**Format**　List the basis, owner, verification and version for each requirement by platform.

```bash
node Studio/memory.cjs spec delivery
node Studio/memory.cjs new delivery
```

| Level-two heading | Required content and conditions |
|---|---|
| Platform conditions (平台条件) | Devices, operating systems, input, channels, feature requirements, sources and review dates. |
| Services and data (服务与资料) | External dependencies, fees, data minimization, opt-out and support, store materials and applicable reviews. |
| Delivery and recovery (交付与恢复) | Permission and approval limits, reproducible build path, actual checks, monitoring, withdrawal restrictions and alternatives. |

**Updates**　Review changes to dependency terms, regions, data processing, pricing or channels.

**Avoid**　Blanket compliance assurances, passwords, actual signing materials or automatic publishing instructions.

**Example**　Only offline desktop distribution is planned. Before adding online analytics, review data processing and opt-out options.

## 04　Maintenance, troubleshooting and upgrades

### 4.1　Quick diagnosis

| Symptom | What to check, in order | After recovery |
|---|---|---|
| Roles or hooks are inactive | Working root, client support, trust, model availability, current permissions | Test a read-only handoff. The lead agent uses the same checklist for any missing roles |
| Node or the project entry point is missing | Check the Node version and Studio path from the repository root | Use a supported LTS version. Preserve source records until recovery and identify stale parts of the brief |
| Writing remains open or the index changed | Check actual paths, branch, staging area, untracked files and other sessions | Have the current writer review differences, save the actual state and check again |
| Review conflicts with the stage | Compare track, type, ID and target version against Section 2.1 | Check Also and inherited items. Never switch tracks to hide a previous failure |
| Fingerprint is stale | Compare documents, versions, mode, multiplayer observations and decisions | Verify evidence, retest affected parts and run assess again |
| Brief is out of sync | Keep originals and check JSON, D records, history, source document ownership and the last write | With authorization, run finish, check and review, then refresh the browser |
| Acceptance disappears after returning to an earlier stage | Check the latest chronological sequence and any reopen or backfilled entries for earlier stages | Reassess and obtain actual confirmation again. Preserve the original history |
| Verification passes but work cannot proceed | Check restrictions, pending D records, sample version, quantity, devices and actual authorization | Check acceptance and permission for the next item. Advance only unaffected, authorized work |

### 4.2　Template maintenance and regression testing

Test writes only in a clean copy. Record the template version and scope of changes, then run read-only checks. Run all commands from the root.

```bash
node --version
node Studio/memory.cjs check
node Studio/memory.cjs next
node Studio/memory.cjs plan
node Studio/memory.cjs spec index
node --test Studio/workflow.test.cjs
node Studio/memory.cjs review
```

On a fresh template, the last command should exit with code 2 because direction and assessment remain open. In an existing project, interpret the result against actual gaps. Workflow tests use isolated copies. Passing tests establish only the tool behavior covered. Verify Unity compilation, playtests, role loading and external platforms separately.

| Change | Keep in sync | Regression priorities |
|---|---|---|
| Operating rules or roles | AGENTS, skill, Team, corresponding TOML and Volume II list | Read-only tasks, reserved paths, conflicts and handoff when roles are unavailable |
| Document specifications or paths | catalog, reading and writing tools, rules, document dictionary and migration procedure | Creating and resuming, missing references, unassessed state and rereading old records |
| Review rules | workflow, brief presentation, examples and tests | Both tracks, multiplayer evidence, returning to earlier stages, revocation, expiry and recovery |
| Brief interface | Input contract, renderer and tracked snapshots | Empty, blocked and accepted states, long text, small screens and reopening offline |
| Manuals or repository inventory | Markdown, matching offline HTML, navigation and archives | File counts, references, sections, command examples and hidden directories in the archive |

### 4.3　Upgrading an existing game by comparing changes

Preserve the original branch, actual game files and uncommitted work first. Compare in a separate branch or copy. V1.4 identifies the template release. The `version` in `Studio/catalog.json` is an independent internal format number. V5, V0.5 and RC1 in examples refer to fictional game versions. Never overwrite `PROJECT.md`, `Docs/`, `brief/brief.json` or the actual project with a blank template. Merge only the shared changes you need. Existing game repositories do not automatically inherit template updates.

When migrating older structures, reassess the stage against actual deliverables. Prototypes and slices belong in 04, production in 05 and scope reduction and polish in 06. Check Version and Criteria in T records and retain historical decision IDs. Migrate handwritten history to Stage history using original sources. Before the first synchronization, check for ID conflicts, production allowance already used and existing authorizations. Leave entries without sources pending review.

### 4.4　Unity directory checks and migration

Run `node Studio/layout.cjs Game` from the game repository root. Pass `.` for an existing project at the root or a repository-relative path for another location. The check leaves files untouched and does not open Unity, initialize Git or migrate the project. Use it only when a project exists.

| Result | Meaning and next step |
|---|---|
| 0 · checked | The three required directories, version file and manifest exist. Sample cache paths match Git exclusions, and none of those caches appear tracked. A missing `_Project/` produces only a notice. Open the project and verify actual versions, assemblies and runtime behavior |
| 1 · Argument or path error | Find the actual project root. Avoid absolute paths, parent traversal, junctions and symbolic links. Skip if the project is still in design |
| 2 · partial | Git is unavailable or the repository root differs. Check manually and record untested items. Never initialize a repository without permission just to remove the notice |
| 2 · blocked | The project structure is incomplete or Git scope is incorrect. Inspect the failing paths first. After changing ignore rules, check for tracked files again |

```bash
node Studio/layout.cjs Game
git check-ignore -v --no-index -- Game/Library/__probe__ Game/UserSettings/__probe__
git ls-files -- Game/Library Game/UserSettings
git status --short
```

The first Git command should show exclusions from the project's `.gitignore`. The second should list no caches. Substitute actual relative paths for other roots. A custom root can have its own `.gitignore` containing `/Library/`, `/Temp/`, `/Logs/`, `/Obj/`, `/UserSettings/`, `/Build/`, `/Builds/`, `/MemoryCaptures/` and `/Recordings/`. Avoid matching every asset directory with these names. Review tracked files individually and obtain permission before cleanup. This check does not scan for keys, credentials, all binary files or Git history.

**First-party code**　In new projects, place features in `Game/Assets/_Project/Runtime/Features/<Feature>/`. Create corresponding test assemblies and specify target platforms, assembly references and test types. Confirm that test discovery finds more than zero tests. Restrict editor assemblies to the Editor platform and verify a Player build. Keep packages and plugins in their required directories. Preserve original `.meta` files and GUIDs. After migration, check scene, prefab and address references. See [Unity special folders](https://docs.unity.com/en-us/engine/6000.0/manual/get-started/project-configuration/special-folders), [Creating a test assembly](https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction/getting-started/workflow-create-test-assembly) and [Assembly definitions](https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/script-compilation/assembly-definition-files/assembly-definitions-creating).

**Upgrading from V1.1**　Merge `AGENTS.md`, local skills, `Studio/catalog.json`, `Studio/layout.cjs`, tests and Git rules. Preserve the current `PROJECT.md`, game credits and actual decisions. Keep template licensing and third-party notices separate from the project's own license to avoid overwriting existing license files. Confirm that the main session, role constraints and entry scene match the actual workspace. The new version number identifies only the template release.

## 05　Optional Art Studio integration

### 5.1　Requirements and scope

`pythonOnPath` reports only a Python-related name on PATH, including possible aliases. `bridgePython.source` and `candidate` describe the selected interpreter separately. A missing selected candidate does not rule out other installations. Use a trusted absolute executable for `PROP_PYTHON`. A broken override takes precedence. The launcher skips Store aliases. Ordinary startup runs no interpreter.

After verifying its origin, `node Studio/first-run.cjs --check-python` requests only the local version. `compatible` means the reported version meets 3.11+, `too-old` is below it, `missing` means no candidate at the selected location, and `unverified` covers skipped, unknown, alias or failed checks. `artStudio` stays `not-checked`. Only an authorized `.\Studio\art.ps1 status` can confirm `connected` and the expected ID. Use distinct, non-nested game and studio roots. Follow [Template Guide, 1.5](Template.md) on conflicts.

Game record tools and the bridge run separately. `node Studio/memory.cjs`, regular hooks and the brief page do not read Art Studio. The bridge uses the Python 3.11+ standard library. On Windows, `.\Studio\art.ps1` tries `PROP_PYTHON`, then the companion interpreter found through the local Node environment, then `python.exe`. Run `python -B -X utf8 Studio/art_bridge.py` directly for the same subcommands. Verify the interpreter, Art Studio scripts and asset sources independently.

| Scope | Requirements |
|---|---|
| Game root | The game repository root contains `AGENTS.md`, `PROJECT.md` and `Studio/art_bridge.py`. Connect only the regular integration checkout. Leave the original template, samples and second worktrees unbound |
| Art Studio root | A compatible Art Studio V1.4 installation with `Tools/art_studio.py`, `Tools/game_assets.py`, `Config/catalog.json` containing `schema_version = 2`, `Library/` and `Projects/`. Tools check structure. The operator verifies implementation and origin |
| Paths | Prefer `ART_STUDIO_ROOT` explicitly set to a trusted absolute path in the current process. Otherwise read `.config/unity-codex-studio/root.json` under the user's home directory, created by Art Studio's `flow register`. Run independently if neither exists. Keep the roots outside each other. Avoid symlinks, junctions and parent traversal |
| Local permissions | `status` is read-only. Connecting or disconnecting requires write access to local Art Studio bindings. Delivery processing requires permission to run trusted Art Studio scripts. Check game and Art Studio write access separately |
| Project identifiers | Begin with an ASCII letter. Subsequent characters can be ASCII letters, digits, hyphens or underscores. Project codes allow up to 62 characters and order IDs up to 64. Leave room for a suffix in `<project>-<nonempty-suffix>`. Avoid Windows device names and the project code Library |
| Local storage | Art Studio stores the project code and local game path in `Production/Sources/<project>.json`. Keep this binding out of the game repository. Never set executable locations from orders or downloaded content |

**Local registration and game bindings**　First run `python -B Tools/workflow.py register` from the trusted Art Studio root. Query it with `location`. To disconnect one game, run `python -B Studio/art_bridge.py disconnect Forest` in its original checkout and verify. In V1.4, `unregister` removes machine registration only when no bindings remain. Otherwise it returns 2 and keeps the registration. The `ART_STUDIO_ROOT` environment variable works independently. Older versions lack this safeguard.

### 5.2　Game-side commands

These examples apply at different times. Do not run the entire sequence. `Forest` and `Forest-A001` are fictional identifiers. For writes, substitute the actual project identifiers and authorized scope.

```powershell
.\Studio\art.ps1 status
```

| Command and arguments | Behavior and limits |
|---|---|
| `status [ID]` | Returns `state`, `project` and `orders` matching local requests. To resume a single task, use `status Forest-A001` to return just that order and keep unrelated history out of the session. Before binding, the suggested project name may be empty. Read-only, with no production tools invoked |
| `connect [PROJECT]` | With no argument, reuse the existing project or a suitable directory name. Supply an English code if the directory name cannot yield one, for example when it uses Chinese characters. Check existing records and bindings before asking Art Studio to register. Rechecking the same binding creates no duplicate order |
| `disconnect PROJECT` | Archive only an exact match for the current game and specified code in Art Studio's `Production/Disconnected/`. Uses the shared Art Studio write lock. Keep other projects, orders and deliveries |
| `request ID PROJECT TITLE GOAL TARGET ACCEPTANCE BUDGET STOP` | Save the original request locally. It can support a one-time handoff without a binding. Identical content can be checked again. Overwriting an existing ID is refused |
| `adopt ID PROJECT` | Retrieve the matching original request from an existing job in a trusted Art Studio. Verify scope and ownership first to avoid duplicate orders |
| `inspect ID` | Ask Art Studio to validate a delivered or recorded integrated version against the local request, approvals, origins, licensing records and delivery fingerprint. A person or agent must still assess actual permission scope and content safety |
| `receipt ID BUILD OWNER CHECK --passed --asset PATH` | Recheck the delivery, actual file and adjacent `.meta` before writing a receipt. Supply one `--asset` per file. The tool cannot determine whether tests actually ran |

**Example request**　After the order ID and project code, supply title, player goal, target environment, acceptance criteria, budget and stopping conditions, in that order. Run only after confirming the scope of this order.

```powershell
.\Studio\art.ps1 request Forest-A001 Forest 'Prop chest' 'Recognize open and closed states from an angled overhead view' 'Windows URP, 96 px' 'Readable silhouette, bottom-center pivot' 'One item, local, no fees' 'Assess first and await confirmation'
```

**Import paths**　Use only repository-relative paths with forward slashes, such as `Game/Assets/_Project/Art/Box.fbx` or `Assets/Art/Box.fbx` for an existing root project. Never pass a `.meta` file as an asset to the receipt command. If importing changes file bytes, add `--derived-from` pointing to the source in the delivery manifest and use `--conversion` to explain the actual conversion, mapping and verification evidence. Each receipt supports one conversion source. Split orders in advance for multiple distinct conversion sources.

### 5.3　Record formats and version relationships

| File | Fields and constraints |
|---|---|
| `Docs/Art/Requests/<ID>.json` | UTF-8 object. `id` and `project` must match the order ID and project code exactly. `title`, `goal`, `target`, `acceptance`, `budget` and `stop` must contain factual, nonempty text. Each allows up to 6,000 characters after trimming. Placeholders are rejected |
| `Docs/Art/Receipts/<ID>.json` | `schema` is 1. `id`, `project`, `asset` and `deliveryHash` identify the delivery. `build`, `owner` and `check` record test evidence. `passed` must be true and `imports` nonempty |
| Each item in `imports` | `path` is the actual game file. `guid` is the 32-character hexadecimal ID in adjacent metadata. `hash` is the file's SHA-256 and `source` is its origin in the delivery manifest. Leave `conversion` empty for a direct match and keep evidence for converted files |
| Art Studio | `Production/Jobs/<ID>.json` stores the stage and original request. `Production/Deliveries/<ID>.json` stores the delivery snapshot. Art Studio saves the receipt in the job after verifying integration |

Keep both game-side attachments by order ID. Never edit an issued request or receipt to fit a different version. For rework or a source change, document the original order, reason, new order and rollback relationship in the T. If the previous order has not been received, notify Art Studio to handle its status first so a later full sync cannot mistake old requirements for a new task.

Add `art` and `assets` to `Also` as needed under Chapter 3. Link attachments to the T and asset ledger by order ID and relative path. `finish` and `check` verify the game workflow. They cannot establish attachment validity, copyright, actual tests or current Art Studio status. The lead agent updates the brief from the latest verified facts.

### 5.4　Synchronization direction and status

**Art Studio side**　Use `.\Tools\studio.ps1` only from the separate GameAssets root. Start with `inbox` to inspect pending files and exceptions. `sync` scans every connected project and writes to Art Studio, so verify the affected scope. When authorized for just one file, use `request <absolute-request-path>` or `receive ID <absolute-receipt-path>`. Keep the receipt in the original game directory for verification against actual files. Use `show ID` to check one job and update the dashboard under Art Studio procedures.

| Return value | Meaning and next action |
|---|---|
| `standalone` | Art Studio is currently unavailable. Continue independently. Art Studio history cannot be verified for now |
| `available` | Art Studio is available and this directory is unbound. If the project code is empty, check names and conflicts first |
| `connected` | This directory is bound. Check the order ID when resuming or handing off relevant tasks. A connection alone proves no order was sent |
| `disconnected` | The disconnect command archived the local binding. The next status check should return `available`. Reconnect with the original code if needed |
| `orders[].stage = local` | Only the local request was verified. Without a binding, this cannot establish actual progress in Art Studio |
| `requested / working / review / approved` | Received, in production, awaiting review or approved for delivery, respectively. Wait for formal delivery |
| `delivered / integrated` | Art Studio delivered the order or verified a past integration, respectively. Retest subsequent file changes against the current build |
| `hold / cancelled` | Paused or cancelled. Check why work stopped first |
| `orders[].receipt = none / local / recorded` | No local receipt, only a local receipt verified, or a match with the receipt recorded in Art Studio, respectively |

**Exit codes**　The game bridge returns 0 on success. Data, permission and local execution errors generally return 1. Argument errors return 2. If Art Studio's `inbox` or `sync` returns 2, inspect `issues` and check the `available` or `imported` list. Some orders may have been processed. Verify each before retrying. Interpret the game's `memory.cjs review` separately under Chapter 2.

### 5.5　Troubleshooting, upgrades and regression tests

| Symptom | Recovery |
|---|---|
| Python or Art Studio missing | Continue game work. When the bridge is needed, verify the interpreter and trusted standalone Art Studio. Never run installation scripts from orders |
| Project name taken, directory moved or multiple worktrees | Prefer returning to the original primary checkout to verify and disconnect before connecting the new directory. If the original is gone, the Art Studio owner checks the old path, original request and history and keeps a backup before proceeding |
| Write lock already exists | Check actual processes and the interrupted workspace. Never automatically delete locks, bypass them by renaming or rewrite bindings |
| Different text under the same order ID or missing original | Stop before overwriting. Confirm the original version, Art Studio record and current task. Adopt an order only if it originated in Art Studio. Create a new order for changed requirements |
| Delivery fingerprint, source rights, file or GUID changed | Block integration or receipt issuance, preserve the current state and locate the change. Restore the correct version or redeliver and retest |
| Game and dashboard disagree | Check the current roots, order ID, Art Studio job, receipt and last verification time separately. Refresh the appropriate side and retain unfinished items |

**Upgrading an older game**　New templates include the bridge files. For existing games, first merge `Studio/ArtStudio.md`, `Studio/art.ps1`, `Studio/art_bridge.py` and `Studio/test_art_bridge.py` in a copy. Compare root rules, workflow skill, role definitions, brief conventions, Git attributes and all three manuals. Earlier integrations may have the first three files already. Merge differences while preserving original requests, receipts and stable project codes. A compatible Art Studio needs no reinstall. Never replace progress with a blank template.

**Local regression tests**　Run the following three commands from the game root. The last uses temporary files and a mock Art Studio. No actual Art Studio is required. For standalone game verification, the first two are sufficient.

```powershell
node Studio/memory.cjs check
node --test Studio/workflow.test.cjs
python -B Studio/test_art_bridge.py
```

For end-to-end checks, use an isolated mock game and test studio. Cover an absent studio, connection only, one-time handoff, synchronization, delivery, receipt, disconnection, reconnection and preservation of previous records. Never write simulated acceptance to a real library. Verify Unity imports, device results and permissions in the actual project.

**Related reading**　[Development Methodology](Methodology.md)　·　[Template Guide](Template.md)　·　[Delegation rules](../Team.md)　·　[Brief input contract](../brief/README.md)　·　[Research](Research.md)

### 5.6　V1.4 privacy and compatibility

`inspect ID` revalidates the order, approval, version, dependency rights and delivery fingerprint inside Art Studio. The game console returns only identity, scope, warnings and a delivery verification summary. Never bypass this boundary by copying raw delivery JSON. Redact sensitive information in business text such as `warningNote`. Receipts remain bound to the original delivery fingerprint. Art Studio also supports fingerprints calculated from verification summaries by older bridges. Preserve production records and avoid manual changes to delivery files.

Art Studio's `summary` reports only asset counts, counts by quality status and job counts. Restrict `dashboard`, `show`, `scope`, raw jobs and logs to trusted local use. If the target workflow is blocked, `set`, `apply` and `reset` return 2 and `saved=false`, preserving previous values. Use one `apply` operation to repair several missing steps. Change switches and paths separately. Pixel-specific Unity delivery requires Windows, Unity 6000.7, the Built-in Render Pipeline and Unity CLI. File delivery has no such prerequisites.

Automatic receipts support only `Game/Assets/` or `Assets/` in a root project. Other roots can run general directory checks. Both sides must review path support before integration. Until supported, document actual verification and gaps in the task and leave the receipt pending. Never copy assets into fabricated paths.

**V1.4 · Portable prop checks**　At the studio root, `python -B Tools/portable_asset.py Staging/Lamp/payload --prepare Staging/Lamp/draft.json --out Staging/Lamp/checked.json` indexes two existing reviews. Start with a fresh payload and a draft spec listing `preview`, `parts`, `runtime` and `authoring`. Use `register --portable` with the checked spec once. A tool that already registered a version must not register it again. The optional `studio-portable-1` profile keeps the v2 manifest and bridge protocol.

**Verify an export**　Use the exact key returned by registration, for example `python -B Tools/game_assets.py archive Projects/Forest/3D/Props/Lamp/v001 Lamp.zip`. Extract it into a short, new path. Run `python -B Tools/portable_asset.py <version-folder>` on the folder containing `asset.json`. Check manifests, local links and review hashes. Inspect real models and textures separately. If assembly depends on another registered asset, keep its exact dependency and use ordinary registration.

**Recovery**　Some migrated packages include `Source/Restore.py`. In a trusted version folder, run `python -B Source/Restore.py ../RecoveredLamp` with an unused destination. It reconstructs original inputs and checks file fingerprints. Building scripts, fonts, third-party tools and Unity behavior require separate checks. Preserve registered history and create a new version for a revision.
