# Unity × Codex Template Guide

**English** · [简体中文](Template.zh-CN.md)

Volume 2 · Project operations and file guide · V1.4 · [Development Methodology](Methodology.md) · [Technical Reference](Reference.md) · [Handbook](Handbook.md)

**Two places cover daily work.** As producer, use the main Codex conversation to set goals, weigh options and confirm scope. Open `brief/Brief.html` in a local browser to review results. Start with chapters 1 and 2. Return to chapter 3 for your current stage and chapter 4 for acceptance. Search chapters 5–7 by filename. Chapter 8 covers troubleshooting and handoffs. Skip chapter 9 if you only use the game project.

| What you need | Where to look | What you can do afterward |
|---|---|---|
| Start with a blank template | Chapter 1 | Create a separate game and send the first prompt |
| Decide what needs your attention | Chapter 2 | Authorize work while keeping key decisions in your hands |
| Know what to expect this week | Chapter 3 | Review results for your stage and decide whether to continue |
| Check progress and plan your time | Chapter 4 | Find test gaps, pending work, estimated effort and external delays in the brief |
| Look up a file that ships with the repository | Chapter 5 | Identify the purpose of each of the 78 repository files and 19 specialist roles |
| Look up a record created during development | Chapter 6 | Know when to create, reuse, update or retain each of 21 record types |
| Locate Unity files, models, caches and starter examples | Chapter 7 | Decide what to commit, back up separately or regenerate |
| Change sessions, change direction or investigate incorrect records | Chapter 8 | Request a check and resume work |
| Connect to Art Studio, place an order, receive a delivery or disconnect | Section 1.5 and chapter 9 | Choose a workflow and track the two optional record types and in-game acceptance |

**[V1.4 quick start](QuickStart.md)**　First session. Open the directory containing PROJECT.md, keep the hidden folders and ask the agent to initialize the workspace. It checks Node, Git, the project skill, role files, Unity roots and editor candidates. Missing Python affects only optional features. A blank project can begin design immediately. A saved setup records no game decision and never reorganizes your sidebar.

## 01 Start with a blank template

### 1.1 Choose how to set up the project

**From GitHub.** In the [template repository](https://github.com/ycr217/unity-codex-studio), choose **Use this template → Create a new repository**. Give the game its own name and check the owner account. We recommend Private for new games. Clone the generated repository and work in the new directory. Keep the template as a starting point for your next project. Each game has its own history.

**From the offline package.** Extract the entire archive. Copy everything inside `project/` to a new game directory, including files and folders whose names start with a dot. Leave the top-level instructions and `examples/` outside the game directory. To use Git, initialize one repository at this new root. Make the initial commit and push to a remote only as authorized.

**Existing project.** Start with a read-only comparison of the current game, including uncommitted files. Merge the template material you need by reviewing the differences. Preserve the existing game, versions, assets and decisions. For a fresh start, create a separate repository. Carry forward only the decisions, assets and permissions explicitly designated for reuse.

**Choose a download.** GitHub's automatic Source code archive contains the template working tree. The game ZIP on the release page adds two fictional examples. The Art Studio ZIP contains the separate studio. You can begin game design immediately. Python is required only to connect to the studio or manage assets independently. If you only use the studio, go straight to `GameAssets/Guide/Studio.html` in that package.

**What to expect.** After reviewing the tools, run `node Studio/memory.cjs check` and `node Studio/memory.cjs next` from the game root. A blank template should show the concept stage and the next task. A `review` exit code of 2 means evidence for review is still missing. A new template has no `Game/`, `Docs/` or production orders. It contains no playable Unity project yet.

### 1.2 Open the right directory

```text
NewGame/                  ← Git root and the directory to open in Codex
  README.md
  LICENSE     THIRD_PARTY_NOTICES.md     SECURITY.md
  AGENTS.md
  PROJECT.md
  Team.md
  .agents/    .codex/     ← Project skill and role configurations
  .gitattributes   .gitignore
  Guide/      Studio/     ← Three manuals and local tools
  brief/Brief.html        ← Current producer brief
  Docs/                   ← Created with the first project record
  Game/                   ← Appears when you create a Unity project
```

1. Open the directory containing `AGENTS.md` and `PROJECT.md` in Codex. If you see only `project/` and `examples/`, enter `project/`. If you see only Assets, Packages and ProjectSettings, go back up to the game repository root.
2. Check the template source and project settings. Enable supported local configuration and hooks only if you trust this copy. The tools use built-in Node.js modules. Choose a maintained LTS release. There are no npm dependencies to install. The template installs no Unity software, online services or art tools.
3. Double-click `Guide/Handbook.html` for the offline overview and `brief/Brief.html` for the blank brief. Read Markdown directly on GitHub. Keep the directory structure intact offline so links between volumes work.
4. During technical setup, use Unity Hub to open or create `Game/`. Put the project directly in that folder. Avoid a second nested folder with the same name or an extra Git repository. If an existing project uses another root, record the actual path and adjust ignore rules.

Keep `Games/Forest/`, `GameAssets/` and `Templates/unity-codex-studio/` separate. The game and studio roots must differ. Neither can be an ancestor of the other. Leave the template unbound because each derived game needs its own identity.

### 1.3 First session

Use this prompt for a new game. Add a known constraint at the end, such as local two-player play only or a five-minute round limit. If you have no specific mechanic yet, describe a moment you want players to experience.

```text
Use English for the conversation and producer brief. Take over from the project root using the project workflow. Check that the template is complete and report the current stage and available capabilities.
Work on design only this round. You may maintain project records and the producer brief. Discuss one question that could change the direction at a time.
Start with one concrete player choice. Describe its cost, visible result, reason to replay, a counterexample and the smallest useful experiment.
Stop after drafting a one-page design and wait for me to confirm the experiment scope. Do not create a project, implement gameplay or push yet.
```

**Initial check.** A fresh copy starts at 01 Concept and direction on the minimal track. There is no build, assessment, active task or pending decision. It is normal for Docs and Game to be absent. When structural checks are available, the lead agent should report the results. There is no runnable version yet. Never invent records to make a check pass.

**First delivery.** Once the gameplay loop can be described, the lead agent creates `Docs/Design/GDD.md` and updates the project index and brief. If there is too little information after the first round, list only confirmed facts, disagreements and the next question. Create a T when work can be paused and resumed independently. Reserve a D for consequential decisions.

### 1.4 Resume later

There is no need to repeat the startup prompt. Return to the same game repository and specify the goal and stopping point for this round. When starting another session, try this prompt.

```text
Continue the last approved task. First check the current version, reserved files and most recent failure.
Stay within the original scope. Stop and report when the result is playable, you hit a blocker or you reach the authorized limit.
```

For a status check, say “Read-only review. Do not change the project.” Read-only questions leave the snapshot unchanged. If you recently edited something in the Editor, identify the paths and results to preserve. The agent should check the actual workspace differences independently.

### 1.5 Connect to local Art Studio when needed

**For game development alone, go directly to chapter 2.** The template works independently by default. Design, development and project checks work without a studio, Python or an art platform account. You can connect later. For studio work alone, open the GameAssets project directly. No game is required.

**If the studio is installed**, create a new repository from the GitHub template for each game. Clone it into a directory separate from GameAssets. Open the new game root in Codex and confirm that this is the main checkout used for daily integration. Give the game’s lead agent the following prompt.

```text
Connect this game to the local Art Studio. Check the game root, stable project ID and studio location first.
Only bind the game and tell me the actual connection result, project ID and whether any orders exist. Do not place orders, generate assets or import anything.
If there is a conflict, preserve the existing binding and explain the cause.
```

**Expected result.** The agent returns `connected`, the project ID and the status of existing records. A new game should have no orders. Connecting alone creates no design, task or art directories. The template includes game-side tools. The studio remains a separate local installation. On first use, ask in the studio session, “Verify the current studio and register it as the location for games on this machine. Do not bind any games.” The lead agent runs `python -B Tools/workflow.py register` from the trusted studio root. Return to the game to request binding. Skip registration if already done. Use `ART_STUDIO_ROOT` for a temporary override. The bridge requires Python 3.11 or later. Keep platform and modeling tools in the studio project.

**When to stop.** A result of `available` means the studio is reachable but the game is unbound. A result of `standalone` means no studio can currently be found here. For project name or directory conflicts, first check which directory should receive orders. Independent development can continue. An unreachable studio leaves the status of any previous binding unknown. See chapter 9 for the first commission and switching projects.

On Windows, `pythonOnPath` reports a PATH entry only. After checking the candidate's origin, use `node Studio/first-run.cjs --check-python` to verify 3.11+. Only an authorized `.\Studio\art.ps1 status` checks the trusted studio. If roots overlap, check registration, bindings and orders. Back up both sides, including ignored data. After an approved move, repeat setup checks in both locations, then check registration and status. Never relocate or rebind automatically.

## 02 How the producer and agents work together

### 2.1 Responsibilities in each round

| When | Producer | Lead agent during authorized work |
|---|---|---|
| Taking over | State goals, constraints, protected paths and effort limits | Read rules and index. Check the branch, current commit, staged, unstaged and untracked changes, existing versions and interrupted writes |
| Starting work | Confirm key choices affecting the experience or scope | Identify current material, reuse originals and open a task if needed. Specify the goal, counterexample, demo, recovery plan and stopping point |
| Execution | Resolve exceptions requiring judgment and complete work you reserved | Check dependencies and prerequisites, assign specialists as needed, manage file ownership, integrate and retest in the available environment |
| Changes | Decide on budget, direction, irreversible actions and external commitments | Report serious risks promptly, update evidence, failed attempts and untested items, and pause affected work |
| Delivery | Open the brief and use the supplied entry point to play or inspect the sample | Verify evidence, organize official records, refresh the brief and report checks, limitations and the next stopping point |
| After acceptance | Specify what you accept for this version and authorize the next step separately | Save the source and limits of the original confirmation, update acceptance history or the decision and resync the brief. Stop where permission ends |

The lead agent takes these steps proactively during actual work with write access. The client, tools and permissions may limit execution. If a step is unavailable, the lead agent should explain what was skipped, the impact and how to recover. No service keeps working after the session ends. No background process monitors Unity.

### 2.2 What the tools handle

| Who or what | What it does | Limits |
|---|---|---|
| Lead agent | Chooses relevant material, reads originals, writes results, assesses actual tests and calls tools | Cannot infer unobserved playtests, costs or acceptance |
| Specialist agent | Returns assigned analysis, candidate files or a specific patch with evidence | Leaves official records, shared scenes, prefabs, packages and project settings to the lead. Cannot publish or delegate further |
| Local scripts | When invoked, create outlines, check references and review conditions, compile task and decision lists and generate the brief | Cannot independently understand the game, estimate schedules, run Unity, judge enjoyment or advance stages |
| Optional hooks | Prompt a handoff when a session starts at the project root and can issue one reminder about a registered unfinished write | Cannot capture unregistered changes or guarantee a save after power loss or forced termination |

One lead agent normally handles one deliverable. When delegation is available and useful, the lead typically uses zero to two specialists. Give each one question with enough context, writable paths, prohibited paths and acceptance criteria. The lead agent handles all shared edits. If a role is unavailable, identify who actually did the work and which independent checks are missing.

Choose the mode before writing a prompt. A producer-opened independent chat may create only a named proposal with explicit write authority. A chat title or method grants no preset privileges. Check the actual role file. Delegated `systems_designer` and `game_designer` return text only. The authorized lead can verify and save it. See `Team.md` for paired prompts and section 8.1 for the return.

### 2.3 Keep the number of decisions manageable

| Event | Where the lead agent records it | Separate decision? |
|---|---|---|
| Clarification of a routine action or existing rule | Current GDD or relevant rules page, with a counterexample test if needed | Usually unnecessary |
| Failed experiment, tuning change or alternative implementation | Changes, verification and timeline on the current task T | Reuse the same T |
| Acceptance, pause or rejection of a version at this stage | Stage history in PROJECT and the brief | Usually no new D |
| Long-term choice shared across systems, expensive reversal, batch approval or permission for a specific delivery | One D per proposal. Update the same ID on confirmation and cite the effective outcome on the rules page | Requires traceable evidence |
| Unresolved disagreement | Record options, recommendation, impact and when a decision is needed | Keep significant issues proposed. Silence grants no approval |

**A T tracks resumable work. A D tracks a decision that needs a history.** Numbers in filenames are unique identifiers only. Short questions need no individual files. Once a disagreement is resolved, put the conclusion in the current rules and retain the earlier evidence.

### 2.4 What requires explicit permission

The producer controls creative direction, trade-offs, risk, costs, acceptance of gameplay and art, batch production and external delivery. External transfers, paid operations, destructive actions, pushes, uploads, submissions for review and releases all require appropriate authorization. One approval may cover a clearly specified set of operations. The lead agent checks its original scope and remaining allowance. Discuss editing, verification, commits, pushes and public release separately.

```text
The sole goal this round is to stop a new match from accepting scoring requests from the previous match.
I will write the scoring rules module. Reserve that path for me and prepare boundary tests, integration and the brief.
Local verification is allowed. Stop and explain the impact before changing the protocol, migrating saves or using external services.
```

To get involved technically, start by writing a core rule, defining valid and invalid inputs or reviewing who owns a piece of data. The lead agent integrates and retests the result. Modules you write also need verification in the final environment.

## 03 A guide to the seven stages

### 3.1 Choose what to review now

New games default to the `minimal` track. If another developer cannot infer the correct result from the one-page design, or changes often affect multiple systems, add the necessary rules and consider the `standard` track. The lead agent explains why to switch, what material is missing and what it will cost. Set the depth of verification separately according to risk.

| Stage | What the producer should receive | Main evidence on the minimal track | Main evidence on the standard track |
|---|---|---|---|
| 01 Concept and direction | One page of gameplay you can explain and a minimal experiment | GDD | GDD |
| 02 Systems design | A walkthrough of a normal case, a boundary case and a failure | Update the existing GDD | Systems |
| 03 Technical setup | Repeatable steps to start, check and recover | Baseline in PROJECT | Architecture and a separate baseline |
| 04 Pre-production | A one-round prototype or a representative slice | A T, playtest or slice | A playtest or slice plus a roadmap |
| 05 Production | Playable changes in this batch and retests of existing paths | T | T |
| 06 Scope freeze and polish | Frozen scope, a complete playthrough and remaining risks | T or polish checklist | Polish checklist |
| 07 Release and support | A candidate you can locate, verify and restore | Candidate record | Candidate record |

The table lists the main material for each review. Continue using the existing design and technical baseline. Add dedicated pages for consequential decisions, independent implementation work or extra risk. Even when reviewing a playtest or slice, use a T to hand off implementation work that can resume independently. The lead agent updates `PROJECT.md` and the brief at every stage. The sections below highlight additions and major changes.

After confirmation of 01, a minimal project can combine checks for 02 and 03 with the first authorized prototype and deliver them together in 04. No extra meetings or artificial sign-offs are needed for individual checks. Existing blockers, holds and failures still need attention. The standard track checks records and prior confirmations in sequence.

### 3.2 01 Concept and direction

**Producer input.** Which players should face what choice, and in what situation? Describe one experience to preserve, one to avoid and any known constraints. Label uncertainties openly.

**Lead agent.** Read the current direction and confirmed constraints first. Ask about one issue per round that could change the design. Compare the costs, feedback and next steps of two actions. Distill the result into a one-page GDD with exclusions for this round, a counterexample, a verification method and stopping conditions. State in the brief that no playable build exists yet.

**Producer review.** Can you describe the first minute from memory, explain why you would try again and identify an observation that would disprove the idea? If you have only a theme or system name, keep working through the scenario. Confirm the direction before authorizing an experiment.

**Sample reply.** “I accept the choice between waiting and taking a detour in G1. Test the cost of waiting on paper first. Leave levels and character models for later.”

### 3.3 02 Systems design

**Producer input.** Prioritize win and loss conditions, the cost of failure, fairness and behavior that must stay unchanged. Resolve ambiguities that directly affect player outcomes.

**Lead agent.** Read the GDD and active decisions. Walk through a normal case, a boundary case and a failure. List hidden dependencies such as restarting, duplicate submissions and reward ownership. Update the GDD directly on the minimal track. On the standard track, create `Docs/Design/Systems.md`. Give a rule its own system page only when multiple areas share it. Create a separate X record for an experiment that must be independently repeatable.

**Producer review.** Do identical inputs produce consistent results in two walkthroughs? If one route always wins, return to 01 and revise the choice. If only engine or networking evidence is missing, define an experiment for 03.

**Sample reply.** “Score an item only once per match. New items can score again after a restart. Test retries and late arrivals from a previous match first. Leave out the reward system.”

### 3.4 03 Technical setup

**Visible outcome.** The lead agent creates the minimum directories needed under section 7.1, runs `node Studio/layout.cjs Game` and records verified paths, tests and exceptions under Baseline in `PROJECT.md`. If no project exists, specify what remains unverified. A separate directory plan is unnecessary.

**Producer input.** Specify target devices, shared technical constraints, tools approved for installation or use, budget and code modules you reserve for yourself. Supply actual test devices when needed.

**Lead agent.** Verify the actual project, Editor version, package lock, entry point and recovery point. Prepare `Game/` within the authorized scope and write reproducible steps in Baseline. On the standard track, create an architecture page tracing one action from input through resolution, display and reset. Address boundaries such as networking and saves early when warranted by risk. Check compilation, start and stop behavior and a minimal assertion. Report unrun checks separately.

**Producer review.** Do you know which folder to open in Unity, which scene to enter, how to verify the result and how to roll back? If startup fails, fix the environment first or narrow the experiment. Paper walkthroughs can continue. Keep Unity checks marked untested.

**Sample reply.** “I accept the baseline for local startup and restarting an empty scene. Implement only a one-round prototype next. Placeholder assets are fine. Keep paid services disconnected.”

### 3.5 04 Pre-production

**Producer input.** Provide one main question for the first test, a minimum readability standard, available playtesters and devices and a limit on experimentation. Decide whether a representative slice approaching final quality is worth making.

**Lead agent.** Check the GDD, baseline, rules and most recent failure. Build or organize the shortest loop from entry through choice, feedback, ending and restart. Preserve a reproducible entry point. Small projects can deliver through the existing T. For a standalone playtest record, separate observed behavior from interpretation in play. For a vertical slice, also record the target camera, quality, performance, hours, rework and unit cost in slice. Add a Roadmap on the standard track, detailing only the current item and the next one.

**Producer review.** Play two rounds in succession and observe whether the choice actually occurs. Distinguish unclear controls, broken rules, a lack of human testers and quality shortfalls. Continue, redirect, shelve or request more tests. Before scaling up, also check a representative sample, actual costs and scope limits.

**Sample reply.** “For V0.5 I accept only scoring and restart across two local clients. Human cooperation is still unassessed. I authorize one test with two players swapping roles. Stop afterward and leave out the second room.”

### 3.6 05 Production

**Producer input.** Approve one observable in-game change, acceptance conditions and exclusions. For a batch, specify the sample version, quantity, cost or rework cap and stopping point.

**Lead agent.** Check prior sign-offs, active scope, dependencies and remaining allowance. Open or resume a T, assign nonoverlapping paths, integrate and test the new behavior, existing critical path and counterexample. Record quantities, changes, rework, evidence, gaps and next steps in the task. Update the original records for affected rules, assets and defects.

**Producer review.** Try the new change first, then replay a previously working path. Acceptance of one item grants no further batch allowance. If regression checks fail, fix or revert first. Return to 04 if the sample standard changes. Before 06, you should be able to play from start to finish and restart.

**Sample reply.** “I accept the flow of the new room in B3. The prompt disappears after restarting the old room. Fix that first and retest both entrances. Pause new content.”

### 3.7 06 Scope freeze and polish

**Producer input.** Freeze essentials, decide individually what may be cut, and specify target devices and nonblocking issues that may remain. Move new gameplay ideas to the list of candidates for the next version.

**Lead agent.** Compare original commitments with the playable build. Propose cuts first, then fix issues in order of severity. Use a T for minimal work or polish for a formal polish pass. Record startup, full playthrough, restart, exit, performance and relevant compatibility checks. Retain reproduction steps for defects and reasons for skipped tests. For multiplayer, complete tests at the target player count.

**Producer review.** Start fresh and play straight through to the end. Critical blockers prevent sign-off. Return to 05 for implementation defects, or 02 or 04 for gameplay discrepancies. Confirm remaining issues, impact and owners before authorizing a candidate build.

**Sample reply.** “For F1 keep both rooms and the countdown. Cut the decorative theme that has yet to start. Once the full path passes on the target device, produce an internal candidate only.”

### 3.8 07 Release and support

**Producer input.** Specify whether the goal is internal archiving, testing by named people or public release. Limit authorization by version, channel, operation and time window. Confirm support responsibilities and rollback conditions.

**Lead agent.** Create one release record per immutable candidate, linking source, dependencies, build, location, checksum and recovery steps. Record fresh install, upgrade, compatibility, launch, complete playthrough and recovery rehearsal results. Maintain Distribution when a real channel requires it. Record receipts only for actual deliveries. Open a task for a hotfix. Assign a new candidate ID and repeat verification when content changes.

**Producer review.** Can you find the final package, explain how to restore it and identify who owns remaining issues? An internal project can finish at archiving. Check authorization and receipts separately for uploads, store submissions and public release.

**Sample reply.** “I accept RC1 for internal archiving. Keep this build and the recovery steps. Do not upload, distribute to others or submit to a store.”

### 3.9 Additional decisions for multiplayer projects

| Situation | What can continue | Limits to record |
|---|---|---|
| Only one human available | Paper walkthroughs, one person controlling multiple roles, bots and two-process technical checks | Record the actual human count and missing roles. This cannot establish real cooperation, competition or enjoyment |
| Minimum human group available | Assign key roles to different people, swap roles, then compare actual choices and waits | Check same-version technical results, human count, valid rounds, role coverage and raw observations. Small early samples support decisions for this round only |
| Preparing for slice review, scaling up or entering 05 | Complete the multiplayer rules page and technical and human test records. Also check the sample and D for batch production | Without the minimum group, keep work limited to authorized reversible trials. Leave the experience unassessed and hold off on scaling up |
| Entering 06 and 07 | Retest the full path with the target player count and environment | Separate two-player tests cannot add up to a four-player match. On version changes, check whether earlier observations still apply |

Suppose the game targets four players and the smallest meaningful group is two. With only one tester, you can check retries, match changes and consistency across two clients. Keep the criteria for recruiting playtesters. Once a second person is available, observe the minimum interaction first. Four-player pacing and device load remain untested. Verifying the target player count and approving a number of levels are separate decisions.

## 04 Manage progress with the producer brief

### 4.1 From opening the page to making a decision

Open `brief/Brief.html` locally. Choose **简体中文** for the Chinese interface. It shows the most recent successfully generated snapshot. Refresh the browser after the agent reports an update. A new project starts with the first deliverable and producer review. Changes, decisions, areas and history appear as real work accumulates.

| Reading order | What to do in the interface | What to determine |
|---|---|---|
| 1 Confirm the subject | Check the date, revision or build and current stage. Click any stage at the top | What this version should deliver. Clicking displays requirements and leaves the current stage unchanged |
| 2 Check limits | Expand “Evidence and limits” (查看依据与边界) or “Stage documents” (查看本阶段文档) on a blank page | Which evidence is present, missing or stale and whether review can begin |
| 3 Verify results | Read “Changes this round” (本轮变化) and “Verification entry point” (验证入口). Try the given scene, device and steps | Whether new behavior is reproducible and existing paths have regressed |
| 4 Review by area | In “Progress by area” (各区域进展), select “Blocked and awaiting acceptance” (受阻和待验收), click “Expand evidence” (展开证据), then switch back to “All” (全部) | Owner, result, evidence, gaps and next item for each area. Unlisted modules have no implied completion status |
| 5 Check multiplayer findings | Expand “Multiplayer verification” (多人验证) in multiplayer projects | Progress on technical checks, minimum human group tests and target player count tests separately |
| 6 Resolve disagreements | Expand the options and trade-offs under “Awaiting producer decision” (待制作人决定) and check “Decisions and impact” (已决定与影响) | What to choose now, the impact of delay and when to revisit |
| 7 Plan your time | Read “Producer effort” (制作人投入), external waits and the next stopping point | Put tasks you can do now, sessions requiring others and waiting conditions on your calendar |
| 8 Check previous conclusions | Expand “Stage outcomes and sign-off” (阶段成果与签收) and “Sign-offs and returns” (签收与退回记录) when present | Whether current acceptance remains valid and which change triggered another review |

“Copy reply” (复制回复) copies an available draft to the clipboard or shows selectable text. It becomes a reply only after you edit and send it to the lead agent. Expanding, switching and copying on the page leave game records unchanged and trigger no build or release.

Give coordination and actual execution separate rows. Name the author, or the reviewer for a text-only opinion. Keep the producer's decision separate. See `brief/README.md` for two rows. For multiple games, open [local boards](../Studio/Boards.html) and select saved HTML snapshots. Reloading cannot generate them. Each owner refreshes their own page as described in [Quick start](QuickStart.md).

### 4.2 Read the status

| Status | Next step |
|---|---|
| Failed (未通过) | Check the failed version and reproduction steps first. Decide whether to fix, roll back or stop |
| Unassessed (未评估) | Identify untested items, missing material or stale evidence. Allow only limited experiments with clear boundaries |
| With reservations (有保留) | Confirm risks and coverage and set conditions for clearing concerns. Check blocked areas |
| Ready for review (可送审) | The lead agent has submitted the evidence. The producer now reproduces the result and decides |
| Sign-off recorded (已记录签收) | Identify the exact version and scope. Check for separate authorization to proceed |

An area can be pending, in progress, blocked, awaiting acceptance or accepted. For example, scoring may be accepted while human cooperation awaits acceptance. Acceptance of one area cannot replace a full stage review. Stage 04 does not mean four sevenths of the schedule have elapsed.

### 4.3 Practice reading a brief

The starter package’s `examples/Multiplayer.html` shows V0.5 of the fictional game *Battery Couriers*. Start with this round’s changes. A duplicate delivery scores only once. Next, check multiplayer verification. One person controlled both roles, leaving the two-player experience unassessed. Finally, check effort. Setting the playtest goal takes 5 minutes. Once a partner is ready, playing and debriefing take 15–25 minutes. Reserve two time slots totaling 20–30 minutes, plus any wait for recruitment.

The second example, `examples/Delivery/Delivery.html`, shows RC1 of the same fictional game. Stage records, samples and existing decisions let you trace a limited expansion and an internal archive. Internal acceptance has been recorded. Public release still needs authorization. Both snapshots are teaching material. GitHub template users can follow this section and chapter 9 of volume 1 to understand the results.

**For connected projects**, check the art area’s order ID and next owner first to see whether it is your turn. If the studio has delivered but the game camera is untested, wait for the lead agent to verify integration. Schedule a sample review once the status is “Awaiting acceptance” and a build and viewing instructions are available. The brief reflects the last result verified in the game session. Opening it does not query the studio. See section 9.3.

### 4.4 How a reply becomes a record

Whenever possible, include the version, accepted scope, untested or rejected items, authorization for the next step and the stopping point. The lead agent converts your natural-language reply into the appropriate records.

| Producer reply | What the lead agent does next |
|---|---|
| “I accept the core direction in G1. Paper testing only next round.” | Append an accepted sign-off and specify the permitted next step. No new D is needed without a consequential trade-off |
| “For V0.5 I accept only single-person control of both roles. I reject the conclusion about cooperation.” | Record a limited outcome, retain the human testing gap and retest conditions, and stay within the corresponding trial scope |
| “Pause this batch until the equipment arrives.” | Record hold and preserve the current T’s state, wait and recovery steps |
| “Reopen systems design. The old item identity rule is void.” | Record reopen, check previous sign-offs, permissions and dependencies, and flag versions needing retests |
| “I approve one new layout based on sample S2 at V0.5b. Stop at the rework limit.” | Check the sample, quantity and actual threshold. Record a traceable expansion decision. If the threshold is undefined, resolve it before starting |

Whenever something actually changes, the lead agent should sync the original source, index and brief. If old and new conclusions conflict, establish which version applies first and retain the evidence behind the earlier judgment.

## 05 The 78 template files

### 5.1 Ten files at the root

This checkout adds a maintainer checklist, an offline board viewer and two tests to the 74 V1.4 files. Its 78 files include 17 Simplified Chinese companions. The tables describe base files relative to the game root. The .zh-CN companions cover README, PROJECT, Team, SECURITY and THIRD_PARTY_NOTICES at the root, the brief README, Guide/Research and both Markdown and HTML for QuickStart, the handbook and three volumes. Keep PROJECT.md as the single live index. PROJECT.zh-CN.md is a reading template. Git data, outer packaging, teaching examples and subsequent game files are excluded.

| File | Purpose and owner | When the producer should read or change it |
|---|---|---|
| `README.md` | Template entry point with first-session instructions, checks and upgrade paths. Updated by the template maintainer | Read when starting or upgrading. Add actual startup instructions once the game exists |
| `AGENTS.md` | Long-term rules for the lead agent covering language, permissions, verification, handoffs and stopping conditions | Review when changing standing rules or addressing recurring mistakes. Keep daily progress elsewhere |
| `PROJECT.md` | The lead agent maintains the current stage, version, scope, baseline, document links and sign-off history | Read the brief day to day. Check this file for inconsistent handoffs, original sign-offs or upgrades |
| `Team.md` | Human-readable list of specialists, assignment examples, effort levels and expected results | Review when adjusting responsibilities, investigating why a specialist was called or checking costs |
| `.gitignore` | Excludes common caches, temporary builds, local directories and some sensitive files from Git | Check when changing the Unity root, adding model directories or arranging backups. New rules leave already tracked files in place |
| `LICENSE` | Full MIT license and copyright notice for the template | Read when deciding how to release the project. Keep required notices and distinguish added game code |
| `THIRD_PARTY_NOTICES.md` | Reference projects, third-party tools and limits on asset rights | Check whether new dependencies need additional notices and licenses |
| `SECURITY.md` | Sensitive local files, redaction requirements for reports and private contact channels | Read before trusting the template or when discovering a leak |
| `MAINTENANCE.zh-CN.md` | Template maintenance checklist | Maintainers only. Exclude from game tasks and progress. |
| `.gitattributes` | Normalizes line endings for selected text files and marks common images, models and sounds as binary | Adjust for cross-platform line endings, asset merges or large-file management. Git LFS is disabled |

### 5.2 Seventeen files for rules and tools

| File | Responsibility | When it matters |
|---|---|---|
| `.agents/skills/unity-studio-workflow/SKILL.md` | Lead agent procedure for taking over, selecting material, starting work, acceptance and closeout | If the client cannot find the skill, ask the lead agent to read this file directly. Update when the process changes |
| `.codex/config.toml` | Default effort level and concurrency limit for project subagents | Adjust subtask resources or troubleshoot configuration loading. The main session keeps the client selection |
| `.codex/hooks.json` | Optional session start and stop hooks that call local handoff checks | Inspect before enabling in a trusted client. Tools can still be called manually through the workflow |
| `Studio/layout.cjs` | Read-only check of the Unity root, ignore rules and tracked caches once the project exists | Recheck on the first trial, root changes and Git rule changes. Leaves the Editor closed |
| `Studio/catalog.json` | Requirements for seven stages and formats, triggers, exclusions and examples for 23 record types | The maintainer updates it when customizing documents or stage requirements. No daily input needed |
| `Studio/memory.cjs` | Command entry point the lead agent uses to read and write tasks and decisions, organize assessments and sync the brief | The lead agent investigates save, recovery and reference errors here. No need to double-click |
| `Studio/workflow.cjs` | Determines required material, historical validity, multiplayer conditions, version relationships and review gaps | See volume 3 if an assessment disagrees with records. Leaves Unity closed |
| `Studio/first-run.cjs` | Inspect local setup and Unity versions | First session or machine change |
| `Studio/first-run.test.cjs` | Local setup tests | Test upgrades on isolated fixtures |
| `Studio/handoff.test.cjs` | Isolated proposal, receipt and review tests | Check concurrent edits and the projected brief |
| `Studio/Boards.html` | Optional local board viewer | Select saved snapshots. No project writes. |
| `Studio/boards.test.cjs` | Offline navigation tests | Check refresh and synthetic V1.4 studio data |
| `Studio/workflow.test.cjs` | Regression tests for the workflow using isolated examples | Run after template upgrades and tool changes. Test gameplay separately |
| `Studio/ArtStudio.md` | Game lead’s art handoff procedure covering when to read, place orders and update records | Read only when connecting, disconnecting, commissioning or handling studio orders. Producers can use chapter 9 |
| `Studio/art.ps1` | Windows bridge entry point that selects local Python and forwards arguments | Optional. If no interpreter is found, the agent checks the local environment. Core game work can continue |
| `Studio/art_bridge.py` | Checks bindings, writes requests, claims existing orders, checks deliveries and generates receipts | Runs separately from game startup and invokes no modeling or paid services. Verify actual integration in Unity |
| `Studio/test_art_bridge.py` | Tests standalone operation, conflicts, record protection, paths and disconnection in temporary directories | Run after bridge upgrades. Uses no real studio and places no game orders |

### 5.3 Four producer brief files

| File | Purpose and maintainer | How to use it |
|---|---|---|
| `brief/Brief.html` | Latest offline brief, generated by the lead agent using local tools and stored in the repository | **Open at every delivery.** Refresh before reading. Update progress through the agent |
| `brief/brief.json` | Inputs and derived results. The lead agent updates the narrative, actual date, entry points, areas, time and multiplayer evidence | If the brief omits something, explain what is missing and have the lead agent correct the original records and regenerate it |
| `brief/README.md` | Field conventions, formats and input examples for maintaining the brief | Consult when customizing data. Producers can skip it in daily work |
| `brief/render.cjs` | Converts checked input into an offline page, including layout and interactions | Adjust only for confirmed presentation changes. Regeneration overwrites manual edits to the finished HTML |

### 5.4 Eleven documentation files

Markdown and HTML present the same content in two formats. Markdown suits GitHub, comparisons and maintenance. HTML supports local search and printing. Update the corresponding offline edition whenever the text changes. `finish` refreshes only the producer brief.

| File | Contents | When to use it |
|---|---|---|
| `Guide/Handbook.md` | GitHub overview of all three volumes at the original entry point | Choose where to start |
| `Guide/Handbook.html` | Local overview of all three volumes at the original handbook address | Open after extraction or from an older bookmark |
| `Guide/QuickStart.md` | Quick start and optional workspace layout | Before the first request |
| `Guide/QuickStart.html` | Offline quick start | Copy a first message |
| `Guide/Methodology.md` | Volume 1, covering decisions from idea to delivery | Set principles for process, code quality and acceptance |
| `Guide/Methodology.html` | Offline volume 1 | Study chapters, find examples or print |
| `Guide/Template.md` | Volume 2, this Template Guide | Look up stages, files and responsibilities on GitHub |
| `Guide/Template.html` | Offline volume 2 | Jump to a stage, search for files or copy prompts during daily work |
| `Guide/Reference.md` | Volume 3, covering configuration, commands, fields, examples and troubleshooting | Technical review and maintenance |
| `Guide/Reference.html` | Offline volume 3 | Search by key, record type or command |
| `Guide/Research.md` | Reference appendix with research dates, samples, pinned versions, original links and selection rationale | Trace the sources of a method or evaluate an update |

### 5.5 Nineteen specialist configurations

Each TOML file describes one role’s responsibilities, reasoning effort, writable scope and deliverables. Its presence makes the role an option. You do not need to open or launch each one or retell the project history to every specialist.

| File | Role and effort | When to call | Expected result | Scope |
|---|---|---|---|---|
| `.codex/agents/game_designer.toml` | Core gameplay design · High | Project kickoff, a gameplay pivot or playtests showing the core choice fails | One-page design proposal, explicit exclusions and a falsifiable question | Read-only |
| `.codex/agents/systems_designer.toml` | Systems and balance design · High | Interacting rules, progression pacing, reward economies or competitive balance | Formulas, boundary examples, tunable parameters and the next single-variable comparison | Read-only |
| `.codex/agents/level_designer.toml` | Level design and onboarding · High | Layout affects routing, guidance, spawn fairness or cooperative roles | A graybox layout description, observable behavior and one change to try after failure | Read-only |
| `.codex/agents/architect.toml` | Technical architecture · Extra High | Module boundaries, major dependencies, save compatibility or hard-to-reverse technical decisions | Recommendation, reasons to reject alternatives, validation experiment, reassessment triggers and order of two upcoming cards | Read-only |
| `.codex/agents/netcode_engineer.toml` | Multiplayer networking · High | Network prototypes, synchronization, reconnection, asynchronous submissions or host departure | State table, failure handling and multi-client reproduction steps. For edits, a patch in agreed directories and verification gaps | Assigned network source and tests |
| `.codex/agents/gameplay_engineer.toml` | Gameplay engineering · Medium | Gameplay features or local fixes with confirmed rules and clear interfaces | Patch, regression cases and scene bindings for the lead to complete | Assigned gameplay code and tests |
| `.codex/agents/ui_engineer.toml` | UI and interaction · Medium | Implementing HUDs, menus or feedback with existing wireframes or interaction rules | UI patch, events to wire up and checks from the actual camera | Assigned UI source and styles |
| `.codex/agents/art_director.toml` | Art direction · High | Initial style selection, benchmark sample review or visuals drifting from target | Benchmark specifications, most serious discrepancy and one correction. The producer retains sign-off | Read-only |
| `.codex/agents/model_artist.toml` | Modeling and texturing · Medium | Making or adjusting one model against approved sample specifications | Editable source, candidate export, preview, polygon count, material slots, provenance and cost | Assigned candidate files outside Assets |
| `.codex/agents/technical_artist.toml` | Technical art and animation · High | Rig deformation, animation transitions, shader issues or unusual rendering costs | Minimal correction, reproduction conditions and target-device checks | Assigned candidate sources or standalone shaders |
| `.codex/agents/audio_designer.toml` | Sound and feedback design · Medium | Defining interaction sounds or mix priorities, or diagnosing repeated playback | Event-to-sound mapping, asset needs, listening comparison steps and provenance gaps | Read-only |
| `.codex/agents/asset_manager.toml` | Asset inspection · Light | Batch checks of names, references, dimensions, budgets and metadata | Exceptions, rules, paths and recommended repair order. No batch renames or moves | Read-only |
| `.codex/agents/slice_scout.toml` | Dependency investigation · Medium | Call chains, state ownership or write conflicts unclear before work begins | Up to five findings, minimal change scope and verification method | Read-only |
| `.codex/agents/test_runner.toml` | Test execution · Light | A specific test script is available or existing reports need organizing | Environment, version, actual passes, failures, unrun tests and minimal reproduction | Writes only assigned temporary test outputs |
| `.codex/agents/playtest_lead.toml` | Human playtesting research · High | Too few testers, experiment design, playtest debriefs or batch decisions | Playtest script, evidence limits, open questions and a single-variable change for the next round | Read-only |
| `.codex/agents/slice_reviewer.toml` | Independent quality review · High | Cross-module work, multiplayer resolution, restarts, saves, major merges or release candidates | Locations, impact, reproduction and minimal checks by severity. List untested items even without blockers | Read-only |
| `.codex/agents/performance_engineer.toml` | Performance diagnosis · High | Device stutter, network congestion or memory and asset budget overruns | One priority experiment, expected benefit, rollback conditions and retest criteria | Read-only |
| `.codex/agents/build_engineer.toml` | Build and release checks · Medium | Playtest builds, cross-platform checks or candidate review | Build checklist, blockers and rollback advice. No uploads or releases | Read-only |
| `.codex/agents/report_editor.toml` | Handoffs and reporting · Light | Condensing several cards into a brief or handoff summary | Ready-to-paste update draft, conflicts and pending decision IDs. No writes to official records | Read-only |

**Effort levels and usage.** The distribution uses models available in the current environment without pinning a model name. Light, Medium, High and Extra High map to low, medium, high and xhigh. Subtasks without a specified role default to Medium. Project configuration limits a session to three child threads. Roles retain their own settings when the main session uses Ultra. Actual loading depends on the client, model availability and permissions. When changing roles, review Team and this table together.

**Save context.** For investigations, provide one question and relevant locations. For tests, send commands and acceptance conditions. For modeling, send dimensions, axes, triangle budget, benchmark and fixed camera first. Verify one item before proceeding. Start with inexpensive previews and return with evidence after two consecutive attempts without improvement. Keep models, complete logs and full history in files. Hand off only differences and locations.

## 06 The 21 record types added during development

**Connected projects have two additional JSON document types.** The first commission or claim creates `Docs/Art/Requests/<order-id>.json`. Successful in-game verification produces `Docs/Art/Receipts/<order-id>.json`. Keep each as an evidence attachment, one per order. They fall outside the 23 project record types and stay out of `Also`. Standalone projects need no empty files. See section 9.4 for fields and storage.

### 6.1 Identify a new record

`PROJECT.md` and `brief/brief.json` already exist in the blank template. Another 21 record types appear under `Docs/` as needed, including tasks, decisions and 19 specialist document types. Together these make up the 23 record types the tools support. A project might use only a few types, or have dozens of tasks and only one or two formal decisions.

**Reading the tables.** A path without `{id}` usually points to one shared file for the project. Paths with `{id}` distinguish objects, experiments, batches or versions. Replace the placeholder in actual filenames, as in `Docs/Handoffs/T3.md`. The short names in the tables help tools and handoffs locate records. Producers can simply describe their needs.

**Ownership.** The lead agent reads the applicable material, creates or resumes original records, registers them in the index and updates them with facts. Specialists supply the required content. The producer reviews trade-offs, experience, risks and permissions. Specialist pages state the applicable version and update date. T and D retain status, sources and history. See [volume 3, chapter 3](Reference.md) for fields and exclusions.

### 6.2 Two record types used throughout the project

| Path | Example | When to create and update | What the producer can confirm |
|---|---|---|---|
| `Docs/Handoffs/{id}.md` | `T3` | Open when work can be paused, retested or assigned independently. Record the goal, counterexample, owner, reserved paths, version, changes, actual tests, failures and recovery. Reuse for retries and blockers | Whether the handoff can continue, how much was actually done and where work must stop |
| `Docs/Decisions/{id}.md` | `D01` | Create for consequential trade-offs or specific permissions. Record options, rationale, impact, source, version, scope and review conditions. Keep one ID through proposal, confirmation or rejection. Preserve the old chain when replacing a decision entirely | Who approved what, on what basis, when it expires and whether any allowance remains |

### 6.3 Eight main design and production documents

| Path | Example | When to create and update | Key contents and decisions |
|---|---|---|---|
| `Docs/Design/GDD.md` | `gdd` | Create in 01 when you can describe a round. Revise when direction changes and reuse in minimal 02 | Player choice, cost, loop, outcome, inclusions, exclusions and minimal experiment. Keep technical logs elsewhere |
| `Docs/Design/Systems.md` | `map` | Create in standard 02 or when systems start sharing state. Update for dependencies, order or ownership changes | Which systems affect others and what to implement first. Put formulas on the rules page |
| `Docs/Technical/Architecture.md` | `arch` | Create in standard 03 or when cross-module rework risk is high. Update for changes to technical boundaries or dependencies | Action flow, sole writer for each state, interfaces, recovery and verification methods. No need to list every class |
| `Docs/Development/Playtests/{id}.md` | `play/P1` | Create in 04 or for a later independent playtest. Keep conditions for retests of the same subject and assign independent versions separate IDs | Who did what under which conditions. Separate observations from interpretation. Exclude bots from human counts |
| `Docs/Development/Roadmap.md` | `roadmap` | Required in standard 04. Update when scope, sequence, dependencies or cuts change | Playable milestones, next two items, dependencies and cut order. Manage personal schedules separately |
| `Docs/Development/Slices/{id}.md` | `slice/S1` | Create in 04 to verify a representative sample or plan batch production. Keep the old version when changing the sample baseline | Quality, cost, device performance, rework and reuse conditions. A successful slice still needs separate batch approval |
| `Docs/Development/Polish/{id}.md` | `polish/F1` | Create in standard 06 or to freeze or cut multiple items. Update after each decision and retest | Essentials, proposed cuts, risk, performance and complete playthrough results. Handle new gameplay separately |
| `Docs/Release/{id}.md` | `release/RC1` | Create one per candidate in 07. Append actual deliveries and rollbacks. Assign a new ID when build contents change | Package, source, checksum, retests, compatibility, recovery, channel permissions and actual receipts |

### 6.4 Eleven specialist documents triggered by risk

| Path | Example | When to create and update | What to check |
|---|---|---|---|
| `Docs/Technical/Experiments/{id}.md` | `trial/X1` | Create for independently reproducible experiments. Add a round for a single-variable change and start a new record for a new hypothesis | Preset thresholds, controlled variables, results and limits of conclusions |
| `Docs/Design/Systems/{id}.md` | `system/scoring` | Create when rules are reused, affect who wins or have complex boundaries. Revise the same rules page | Inputs, formulas, units, exceptions, examples you can recalculate and counterexamples |
| `Docs/Technical/Multiplayer.md` | `multi` | Create when multiplayer state appears. Required for a slice or expansion in 04 and from 05 onward. Update for role, protocol or exception handling changes | Input ownership, authoritative state, departures, reconnection and duplicate submissions. Record human observations separately |
| `Docs/Art/ArtBible.md` | `art` | Create when first agreeing on style or sample standards. Update for camera, pipeline or style constraint changes | Positive and negative examples, scale, readability, budgets and on-device sample checks |
| `Docs/Art/Assets.md` | `assets` | Create when assets involve provenance, permission, delivery or replacement. Register imports and revisions individually | Source and export locations, license, version, GUID, integration status and cost |
| `Docs/Design/Interaction.md` | `ux` | Create to unify inputs, focus, navigation, accessibility or error feedback. Update when interaction changes | Entry and exit, recovery after disconnection and checks across screens |
| `Docs/Technical/Save.md` | `save` | Create when saving persistent data or facing compatibility risks. Update when structure, version or migration strategy changes | Fields, versions, upgrades, corrupted saves, backups and recovery cases |
| `Docs/Design/Content/{id}.md` | `content/room` | Create for levels, rooms or repeatable content with independent production requirements. Revise per object | Teaching goal, layout constraints, permissible variation and regression entry point |
| `Docs/Development/KnownIssues.md` | `issues` | Create when defects span tasks or are deferred. Update on reproduction, repair, retest and closure | Severity, affected versions, reproduction, owner, residual impact and review conditions |
| `Docs/Development/Verification/{id}.md` | `qa/Q1` | Create when one T cannot clearly describe combinations of devices, platforms, inputs or environments | Passes, failures, skips, evidence and gaps for each version and environment |
| `Docs/Release/Distribution.md` | `delivery` | Create early when choosing a channel, external service, data handling or operational requirements. Update when channels and conditions change | Platform constraints, support, permissions and verification checklist. Actual candidate results stay in release |

### 6.5 How the directory grows

**Short single-player game.** The first design produces only a GDD. Technical setup reuses the index. Prototyping, production and polish each get one task. Internal archiving adds a candidate record. A project without consequential decisions requiring a history may never need a Decisions directory.

```text
Docs/
  Design/GDD.md
  Handoffs/T4.md
  Handoffs/T5.md
  Handoffs/T6.md
  Release/RC1.md
```

**Standard multiplayer project.** Create Systems and Architecture when systems share scoring state. Add Multiplayer once multiplayer state is identified. Open P1 for the first standalone playtest and S1 for a representative slice. Put the near-term production sequence in Roadmap. Open P2 for a second playtest with swapped roles and record expansion approval in D02. Use T6 for the new room handoff, F1 for polish and RC1 for internal archiving. The two teaching snapshots show two points in this process.

**Reuse and retention.** Update the same page for the same rule, the same T for the same task and the same D when resolving a proposal. Retain original environments and results for cross-version experiments. Keep tasks, failed samples and superseded decisions after work ends. Read retained records selectively. New sessions need only relevant history.

## 07 Other files in the project, asset folders and starter package

### 7.1 What Unity adds

**Open the right location for each tool.** Git and Codex use the repository root. Unity Hub opens `Game/`. The template recommends the name `_Project`. Keep the layout of existing projects and have the lead agent record exceptions after checking paths. The following map shows locations to create on first use. Empty directories can be omitted.

```text
Game/
├── Assets/
│   ├── _Project/
│   │   ├── Runtime/
│   │   │   ├── Features/<Feature>/  Feature code, dedicated configuration and prefabs
│   │   │   └── Shared/              Interfaces and implementations used by multiple features
│   │   ├── Scenes/                  Entry, level and verification scenes
│   │   ├── Art/                     Accepted art shared across features
│   │   ├── Audio/                   Shared sounds
│   │   ├── UI/                      Shared controls, fonts and icons
│   │   ├── Editor/                  Editor-only tools
│   │   └── Tests/
│   │       ├── EditMode/            Rules and Editor tests
│   │       └── PlayMode/            Runtime and integration tests
│   └── ThirdParty/                  Relocatable third-party assets
├── Packages/                        Dependency manifest, lock file and embedded packages
└── ProjectSettings/                 Shared project settings
```

**Responsibilities.** The producer confirms the scope of changes and what should be visible at acceptance. The lead agent assigns writable paths and maintains shared scenes, prefabs and project settings. Specialists work within authorized modules. If the first experiment needs just one feature and one verification scene, create only those directories. In the brief, the lead agent reports whether the game launches, whether tests are discovered, remaining risks and the next decision.

**Exceptions.** Follow actual requirements for Package Manager dependencies, plugin-specific paths, Unity reserved directories and existing project structures. Keep source artwork in the separate studio or in `ArtSource/` at the repository root. The latter is ignored by default and needs a separate backup. Put only approved runtime assets in the game. Keep archives, service keys and original licensing evidence out of Assets.

The table gives common examples. Actual files depend on the Unity version, creation template, chosen packages and game. They fall outside the 78 repository files and 21 additional project record types. New projects default to `Game/`. For existing projects, interpret paths relative to the real Unity root.

| Path or type | Origin and purpose | Typical handling |
|---|---|---|
| `*.cs`, `*.asmdef` and tests under `Game/Assets/` | Developers or authorized agents create gameplay, module boundaries and tests | Commit as source. Follow the project’s directory conventions. The lead agent verifies tests in the appropriate environment |
| `*.unity`, `*.prefab`, `*.asset` | Scenes, reusable objects, configuration or data assets | Save with dependencies and metadata. Assign one integrator and reopen to verify references |
| `*.mat`, `*.shader`, `*.anim`, `*.controller`, models, textures and audio | Runtime assets and presentation files integrated after sample approval | Record provenance, version and budget. Check through the actual camera. Choose recoverable versioning for large binaries first |
| `*.meta` | Metadata Unity generates for files and directories under Assets, storing GUIDs and import settings | Commit, move or restore with the corresponding asset. Deleting metadata alone can break scene references |
| `Game/Packages/manifest.json` | Direct project package dependencies and related settings | Review changes before committing. Keep private credentials out |
| `Game/Packages/packages-lock.json` | Dependency versions resolved by Package Manager | Usually committed once generated. Check alongside the manifest when reproducing dependencies |
| `Game/ProjectSettings/ProjectVersion.txt` | Identifies the Editor version | Commit with project settings. Read first at handoff and preserve a recovery point before upgrading |
| Remaining `Game/ProjectSettings/` files and required embedded packages | Input, physics, rendering, platform and other project behavior | Review and commit necessary changes. Avoid simultaneous edits to global settings by different roles |
| `Game/Library/`, `Temp/`, `Obj/`, `Logs/`, `UserSettings/` | Local caches, intermediate files, logs and personal settings | Ignored by default. Extract relevant evidence from logs worth keeping and save it separately |
| `Game/Build/`, `Game/Builds/`, `MemoryCaptures/`, `Recordings/` | Exported builds, profiling snapshots or recordings | Ignored by default. Keep controlled archives and location references for cited packages and reports |
| `*.csproj`, `*.sln`, `*.slnx`, `.vs/`, `.idea/` | Projects and user state generated by local development environments | Ignored by default. Review shared configuration separately as the project requires |

### 7.2 Deliverables outside version control and local data

| Path or type | Why it appears | What the producer should confirm |
|---|---|---|
| `.git/` or the `.git` file in a worktree | Managed by Git after cloning, initialization or worktree creation | Absent from the offline package. Avoid initializing Git again inside Game or replacing history with another project’s |
| `ArtSource/` | Optional area for model, texture and animation sources and candidate exports | Ignored at the root by default. Designate a separate library or other controlled backup and record source versions |
| `Artifacts/` | Optional packages, logs, test results, verification screenshots and recordings | Ignored by default. Save important evidence separately so colleagues can access it even without your local path |
| `.local/` | Local tools and private work material | Ignored by default. Document nonsecret parameters affecting reproducibility and manage private values separately |
| `.env`, `.env.*`, signing keys, certificates, `.codex/auth.json`, `.codex/sessions/` | Local material used by external services, signing tools or clients | Common types are ignored. The exception, `.env.example`, should contain only blank or dummy values. Still check the actual diff before committing |
| `*.studio-*-*` | Local tools temporarily stage new content when replacing a file | Normally disappears after a successful write. If leftovers remain, check concurrent writes and the original file before overwriting anything |
| Additional `AGENTS.md` files, build settings, CI workflows or third-party plugins | Manually configured for local rules, automated builds or external capabilities | Optional additions. Review scope, fees, data transfers and execution permissions first |

**Separate art project.** Large source files can live separately. The game team supplies the asset ID, use, units, axes, pivot, camera, material and performance budgets. The art team returns editable source, candidate export, preview, provenance and cost. The lead agent integrates the asset in Unity and verifies references. The producer reviews the sample through the actual camera before deciding on batch production. The asset ledger records both the source version and the version used in the game.

**What to back up.** Exclude caches you can regenerate. For irreplaceable sources, accepted packages, evidence and required dependencies, specify a location, version and person responsible for recovery. Ignore rules control what Git collects by default. They provide no backup. External storage, Git LFS and automated builds are disabled by default.

### 7.3 Material exclusive to the offline starter package

| Location | Purpose | Include in a new game? |
|---|---|---|
| Outer `LICENSE` and `THIRD_PARTY_NOTICES.md` | Licensing and third-party terms for the package and teaching material | Match copies in `project/`. Retain applicable notices when redistributing |
| Top-level `README.md` | Archive structure and starting points | Leave at the outer level |
| `project/` | Full contents of the corresponding GitHub template version, including this guide and a blank brief | Copy all files and directories inside this directory only |
| `examples/README.md` | Background and caveats for two fictional snapshots | For learning only |
| `examples/Multiplayer.html` and `examples/Multiplayer.json` | Pre-production brief and example input used to generate it | Open the HTML and use the JSON for comparison |
| `examples/PROJECT.md` and `examples/Docs/` | Pre-production project index and original records | See chapter 6 to trace an example |
| `examples/Delivery/Delivery.html` and `examples/Delivery/Delivery.json` | Internal delivery brief and example input used to generate it | Compare changes in approvals and actual tests against the first example |
| `examples/Delivery/PROJECT.md` and `examples/Delivery/Docs/` | Internal delivery index and accumulated material, including later playtests, samples, expansion, polish and a candidate | For learning only. These filenames match real project files. Never overwrite game records |

### 7.4 Compare files in the two teaching snapshots

The first snapshot stores records in `examples/Docs/` and the second in `examples/Delivery/Docs/`. For reused filenames, each directory preserves the state at that time. Compare the two `PROJECT.md` files first, then locate files from the table. The examples illustrate one possible game. The template leaves game content open.

| Files | What the example records | Questions the brief can answer |
|---|---|---|
| `GDD.md`, `Systems.md` | Choices and system dependencies for one carrier and one gate operator | Why have two human players swap roles? |
| `X1.md` | A direct route of 4 steps plus a wait versus a 7-step detour, comparing waits of 0 and 5 steps | Can the two timings change route selection? |
| `Architecture.md`, `Multiplayer.md` | Who resolves delivery, what each client sees and how to handle old messages in a new match | Why is one client’s animation insufficient to establish correct scoring? |
| `Roadmap.md`, `D00.md` | One room in the first round to test role division first | Why wait before making a second map? |
| `ArtBible.md` and later `Assets.md` | Battery silhouette, camera, polygon limits, provenance and use of sample A1 | How should the finished asset be reviewed and where may it be used? |
| `P1.md`, `T3.md`, `S1.md` | One person controlling both roles, duplicate scoring checks and the V0.5 single-room sample | What experience evidence is still missing after the technical checks pass? |
| `D01.md` | Moving from the choice to wait to prioritizing two-player role division | What question should the next playtest answer? |
| `P2.md`, `S2.md` | Two humans swapping roles over two rounds in V0.5b and a representative slice review | What evidence was added before approving limited expansion? |
| `D02.md`, `T6.md` | Only one new layout authorized. Stop if rework exceeds half an hour. The task records regression checks for both layouts | Did this batch exceed its scope? Is the allowance exhausted? |
| `F1.md`, `RC1.md` | Two rooms frozen, candidate package archived internally and recovery verified | Can the project close? Which external actions still lack permission? |

**Practice tracing evidence.** Work backward from the internal archive in RC1 to the scope frozen in F1, actual output in T6, quantity limit in D02, quality evidence in S2 and human observations in P2. Explain how the evidence connects wherever versions change. The earlier S1 and P1 still help explain why production initially stayed small.

## 08 Handoffs, changes of direction and common problems

### 8.1 Is the handoff complete?

There is no need to read every historical page. A new session should locate the current task, rules, decisions and evidence through the index. It should explain how far you can play, which attempt failed, who reserved which files, what remains inconclusive, how to retest next and when to stop. Use this prompt for a spot check.

```text
Take over in read-only mode. Compare the actual workspace with the project index, current task and necessary evidence.
Report separately on what I can experience in this version, verified results, sign-offs, untested items, reserved paths and next authorization.
Identify any discrepancies between records and the workspace. If material is missing, list minimal recovery steps. Leave all files unchanged.
```

If the report differs from your experience, point out one specific discrepancy and ask the lead agent to check the version and source. Once corrections are authorized, update the originals, index and brief.

**One independent assignment from request to review**

The game lead first records T4 / 02-01, the one-token refund question, the sole draft path, author, reviewed baseline G1, working systems map M1 and prompt R1. Record a dated before-and-after entry in Timeline for changes to scope, authority or path and issue a revised prompt. Reserve official edits for the lead.

At start and again before delivery the author checks `PROJECT.md`, `Docs/Handoffs/T4.md`, design sources, decisions, permissions, Writing and the actual diff, even if M1 still has the same label. Compare an existing draft first. Optionally use the read-only `handoff` comparison in [Reference, 1.3](Reference.md). Keep the same assignment when unchanged. Record harmless edits and continue. If T4 is being written, preserve the marker and discuss only unaffected questions. On a material difference, stop affected writes and return the delta. Wait for confirmed terms. Never overwrite a draft or use an obsolete path.

**Start receipt**　After checking scope, the author adds the actual date and sends one line for the producer to relay. Until then keep the row planned with a missing-receipt gap. The lead verifies it once, marks the same owner's row in progress, and records the receipt and next delivery. Duplicate or late messages cannot reverse progress. Record pauses and exits with a reason.

```text
T4 / 02-01 · G1 / M1 / R1 · Discussion started, no submission · Expected Docs/Proposals/Economy-v0.1.md
```

**Delivery example**　Include the following information in the original draft or return it as text if writing is restricted.

```text
T4 / 02-01 · Used G1 / M1 / R1 · Docs/Proposals/Economy-v0.1.md
Confirmed cost of one token per turn. Suggest a single refund. Repeated failures remain undecided.
Calculated zero balance and two consecutive failures. No playtest. Stop at lead review.
```

The producer need only relay “Review T4 at `Docs/Proposals/Economy-v0.1.md` against current decisions. Report conflicts and stop at review.” Without a draft or text, report only verified progress. With a submission, mark lead review pending and inspect the original. Return stale work with the old and new terms, such as a changed refund limit. On successful review integrate only authorized content, preserve open questions and wait for separate producer sign-off. Neither review nor a receipt advances the stage.

The lead updates T, Current and the brief. Once other writers have finished, run `node Studio/memory.cjs finish` and `node Studio/memory.cjs check`. Match the owner, state, actual versions, evidence and next action across the index, source rows and HTML. A structural pass cannot prove that work started.

### 8.2 When to stop and investigate

| Situation | Usual response |
|---|---|
| Blank project has no Docs, Game or decision records | Expected. Create them as needed once the corresponding work occurs |
| Extensive discussion but the brief is unchanged | Check whether the session was advisory, read-only or awaiting write permission. Verify the repository, last successful sync and browser refresh |
| Agent reports Writing, another session updated the index or temporary files appear | Pause concurrent edits to the same file. Check ownership, differences and actual progress. Have the original writer save the current state. Avoid clearing markers manually |
| Brief shows unassessed despite actual play | Check build, actual participants, test conditions, evidence location and owner assessment. Add original information and reassess |
| A previously accepted result needs review again | Check for version changes, modified evidence or decisions, or a return to an earlier stage. Keep the previous conclusions and retest affected areas |
| Node, Unity, a specialist or required equipment is missing | Continue feasible work. Without Node, retain source records manually and mark the brief stale. Without Unity, make no claims of on-device success. If a specialist is missing, name the actual contributor |
| You want to change confirmed core gameplay | Give one example each of current and desired behavior. The lead agent identifies affected rules, implementation, assets, cases and permissions and preserves a recoverable version first |
| The template repository has an update | Existing games remain unchanged. Compare shared files in a copy first, preserving actual progress, sign-offs and local edits |

### 8.3 How to tell whether a round is delivered

- The version and verification entry point are clear. If the result cannot run, reasons are listed.
- The producer can identify actual changes, failures, untested items and differences from previous work.
- Important decisions include sources, impact and scope. Pending decisions specify what needs an answer.
- The next session can resume work and identify stopping conditions.
- Further investment, external actions and release permissions have separate boundaries. Without further authorization, stop at this delivery.

## 09 Work with Art Studio

### 9.1 Arrange the two projects

Open the game and studio as separate projects in Codex. Each game has its own root. Several games can share one studio. The game’s `Studio/` directory holds project tools only. Use the existing GameAssets project for the studio. Models, textures and technical art need no separate repositories. Keep everyday production skills in the studio project.

```text
Workspace/
  Games/Forest/      Game A. The main session manages gameplay, commissions and integration
  Games/Harbor/      Game B. It has its own records and asset versions
  GameAssets/        Shared studio managing sources, production and delivery
  Templates/unity-codex-studio/   Unbound template
```

Game and studio must be distinct and neither may contain the other. If misplaced, follow section 1.5 before changing any binding.

| Mode | What to do | Binding required? |
|---|---|---|
| Standalone game | Start design, grayboxing and programming directly. Make art in the game when needed | No |
| Standalone studio | Organize, produce, verify and register reusable assets in the studio project | No |
| Occasional commission | Write a request in the game and have the studio receive that file. Use a single file to report integration afterward | No long-term binding. Both sides still need access to the handoff files |
| Ongoing collaboration | Bind once from the game as described in section 1.5. Use order IDs for subsequent handoffs | Designate one main checkout per game |

**You can change modes.** Using placeholders today leaves you free to commission final assets tomorrow. Correctly imported game content remains usable while collaboration is paused. Fix any assets that depend on absolute studio paths at runtime before delivery.

**Change tools in the studio.** Open `Dashboard/Flow.html` in the studio. To preview a plan once, select “This order only” (仅本单). To keep using a choice for one game, select “Specific game” (指定游戏). Adjust an individual step and copy the prompt into the studio session. Changes affect future selections only. Existing orders keep the tools selected when work began. Hunyuan3D and Tripo are optional. Skip this step entirely if the studio is absent.

### 9.2 Your first complete commission

The example uses the game ID `Forest`. In practice, use the project and order IDs the agent returns. Each prompt applies at a different point in the process. The studio and game exchange information through local files. After switching projects, you usually need only the order ID and this round’s goal. No need to repeat the design.

**Step 1. Describe the request in the main game session**

```text
Commission one chest sample for the current task. Players should be able to tell whether it is open from an angled overhead view.
Read the confirmed camera settings and budget, complete the acceptance criteria and send just one order to Art Studio.
Have the studio assess existing assets first. No production, external transfers or payments yet. Give me the order ID and a one-sentence handoff.
```

The game’s lead agent checks the current task, ID and specifications. If key facts are missing, it asks only questions affecting the result. It creates the request, adds the order ID to the task and updates the art area. Suppose it returns `Forest-A001`. The file is now in the game and awaits studio intake.

**Step 2. Switch to the Art Studio session for intake**

```text
Check and receive Forest-A001. Handle only this order. First check reusable versions and licenses.
Give me one recommended approach, sample cost and risks. Stop after assessment.
```

The studio lead agent checks the inbox, receives orders within the authorized scope and looks for an existing record with the same ID. If other games have pending work, receive only the matching file. After the studio proposes an approach, the producer decides whether to proceed and how much to spend. Use the same order ID for sample review, rework and delivery. Uploads, payments and larger production runs each follow their own actual authorization.

**Step 3. Return to the game session after delivery**

```text
Check the delivery scope, provenance and contents of Forest-A001. Confirm rollback is possible, then integrate only approved files in the test scene.
Check readability, size, materials and references through the actual camera. Record a receipt if checks pass and retain the issue if they fail.
In the brief, tell me where to look and the one thing I need to judge. Do not replace assets in bulk.
```

The game lead checks the original order and delivery before verifying the actual import. If delivery is pending, import permission is missing, the Editor is unavailable or tests fail, keep the task pending and specify which evidence is missing. The producer reviews the actual view and decides whether to keep the result or request rework.

**Step 4. Return to the studio to reconcile the receipt**

```text
Check and record only the integration receipt for Forest-A001. Confirm the asset version used and the actual build containing it, then update the studio dashboard.
```

The studio verifies and saves the integration record. When the game lead next resumes the task, it checks the result and updates the brief. The studio has no background watcher. Opening the brief triggers no sync. If an authorized studio sync has already recorded the receipt, the lead agent only needs to check the existing result.

### 9.3 Decide what comes next from the game brief

| What you see | Next owner | What it means |
|---|---|---|
| Request saved only in the game | Studio lead agent | Awaiting intake. Production has yet to begin |
| Received or in production | Studio lead agent | Check the current stopping point, budget and blockers. Wait for a specific sample review request |
| Candidate awaiting review | Producer or designated reviewer | Compare agreed positive and negative examples. Decide whether to deliver or make one correction |
| Delivered, game verification pending | Game lead agent | Check permissions, import scope and test entry point first |
| In-game checks passed, receipt awaiting intake | Studio lead agent | Test results are saved. Cross-project usage still needs reconciliation |
| Integration registered in the studio | Game lead agent and producer | Technical records are complete. Use the specific build to decide on experience acceptance and further investment |

**Sample brief.** “Art · Forest-A001 · B12. Integrated into the test scene. Open and closed states are clear up close. Occlusion at a distance is untested. The game lead owns the follow-up test. Check both distances at the warehouse entrance in B12. Allow 5 minutes.” Record external waits separately from your own effort. List options only when your judgment is needed. Keep detailed production history in the studio.

### 9.4 Files added during development

| Location | Created by | What to keep | What to leave out |
|---|---|---|---|
| Game `Docs/Art/ArtBible.md` | Game lead agent when first defining a reusable style or sample standard | Camera, positive and negative examples, dimensions and sample review method | Full production log |
| Game `Docs/Art/Assets.md` | Game lead agent when retention, replacement or licensing first matters | Source, use, location of permission evidence, version, import path, GUID, cost and rollback | Account information and private original permission records |
| Game `Docs/Art/Requests/<order-id>.json` | Generated by the game on ordering or claimed from an original studio order | Project ID, order ID, title, goal, runtime conditions, acceptance criteria, budget and stopping point | Large asset files, access keys and unconfirmed permissions |
| Game `Docs/Art/Receipts/<order-id>.json` | Generated by the tool after successful game verification | Build, verifier, actual results, delivery fingerprint and mapping between actual files and sources | Fabricated passes, tests never run and subjective acceptance |
| Studio `Production/Sources/` and `Disconnected/` | Created on explicit connection or disconnection | Local game directory bindings and archives | Keep out of the game repository |
| Studio `Production/Jobs/`, `Rights/`, `Deliveries/` | Maintained by the studio as work progresses | Jobs, permission evidence, delivery snapshots and verified receipts | Keep the studio as a separate project |

Chapter 6 covers the two game-side Markdown files. Both JSON types are append-only attachments. Create a new order linked to the previous one for new requirements. Reuse the same task for routine exchanges. Individual models need no formal decision by default. Review game-side attachments against repository visibility before adding them to version control. Keep only controlled references for material that lacks disclosure permission.

### 9.5 Standalone use, pauses, disconnection and migration

- **One-time handoff.** You can hand over a specific request file without a binding. If the studio created the order first, the game lead checks the project and task before claiming that same original order. The game retains the actual locations of the original order and receipt. The studio needs to read the import results during verification. If there is no studio, use the game’s own acceptance and asset ledger process.
- **Temporary pause.** Simply stop placing new orders. The binding remains active, and later studio syncs may process existing records. To stop future scans, explicitly disconnect.
- **Disconnect.** Send the following prompt from the original main game directory. The studio must be reachable. Disconnection archives only this game's local binding. It leaves existing jobs, assets, licenses and receipts intact.

```text
Check the current game ID and outstanding orders. Disconnect only this game’s Art Studio binding and verify the result.
Keep all tasks, deliveries and usage records. Leave other games untouched.
```

- **Change directories or computers.** Disconnect first if you can reach the original checkout. To move the studio to another machine, migrate assets and history separately following its manual. After restoring the game repository and studio, check pending order IDs first, then verify and bind the new main checkout using the original project ID. If the original directory is lost, the studio owner should back up the old binding and verify ownership before making changes.
- **Upgrade an existing game.** GitHub template changes leave existing games untouched. Compare the four bridge files in section 5.2 and applicable project rules in a copy. Preserve real records, settings and local edits. See [volume 3, chapter 5](Reference.md).

**Further reading** · [Volume 1, production methods and examples](Methodology.md) · [Volume 3, fields, commands and recovery](Reference.md) · [Back to the Handbook](Handbook.md)

### 9.6 Bindings, evidence and personal settings

- If other games still use the studio, run `python -B Studio/art_bridge.py disconnect Forest` only from the main checkout of the game to disconnect. Replace Forest with the actual ID. Recheck `status` and the binding count reported by `python -B Tools/workflow.py location` in the studio. Run `unregister` only once all sources are disconnected and removal of the local registration is confirmed. With active bindings, V1.4 preserves the location and returns 2.
- During handoff, use `inspect` to check scope, warnings and file fingerprints. Original studio records stay local. Moving original delivery records, licensing evidence, sign-off text or the local dashboard into the game repository requires permission. For counts alone, run `python -B Tools/art_studio.py summary` in the studio and review the output before sharing.
- Preview tool selection with `python -B Tools/workflow.py plan prop --use shape=tripo` first. V1.4 refuses to save preferences for an unavailable plan. Verify the required tools or choose another approach once authorized. Adjusting the workflow alone starts no work.

**V1.4 · Review one portable asset**　In the local studio dashboard, select the latest version and open `Overview.html` when provided, or read `report.md`. The newest version may still be pending. Clear the latest-only filter to compare versions. Check `QA/Reviews/Art.md` and `QA/Reviews/Technical.md`. When a defect was repaired, review `QA/Revisions/` for the original problem, the change and the retest. A production revision and a library version can have different numbers.

**The studio lead** packages source, outputs, parts, textures and evidence. The lead checks the detached export before retiring working files. The producer reviews unresolved risks and selects the version for testing. The game lead checks rights and only imports the selected runtime files and textures in an approved test location. Keep original records and scripts out of the game repository. Find the full studio guide in the separate Art Studio ZIP at `GameAssets/Guide/Portable.en.html`.
