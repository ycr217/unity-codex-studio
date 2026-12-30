# Unity Game Development Methodology

**English** · [简体中文](Methodology.zh-CN.md)

Volume 1 · Production and acceptance · V1.4 · [Template Guide](Template.md) · [Technical Reference](Reference.md) · [Handbook](Handbook.md)

**Who this is for** Independent developers and small teams managing production from concept to delivery. Start with Chapters 1–4. During implementation, consult Chapters 5–8 as risks arise. Section 7.6 explains when to use Art Studio and how to manage art costs across all seven stages. Chapter 9 uses single-player and multiplayer examples to show how one delivery can inform the next investment decision.

**Three questions guide this volume.** How do you turn an idea into observable gameplay? How can you test the most consequential unknown at the lowest cost? How do you decide whether to continue, cut scope or stop? See Volume 2 for repository operations and file purposes, and Volume 3 for field constraints and troubleshooting.

**[V1.4 quick start](QuickStart.md)**　Before the first experiment, separate design readiness from tool readiness. Identify the primary project and one lead. Create additional chats only for distinct outcomes. Keep existing sidebar sections or use none. A discovered editor has not yet built or tested the game.

## 01 Production principles and responsibilities

Build each iteration around one claim you can test. Describe the player behavior you expect, identify a counterexample that would disprove the claim and decide how much time and effort that evidence is worth. The producer's first sign-off can cover just one experiment.

| Question | Actionable answer | Next deliverable |
|---|---|---|
| What should the player do? | Decide whether to wait for a teammate before the timer runs out | An action and outcome someone can describe |
| Which unknown poses the greatest risk? | One person could perform both actions, making cooperation pointless | The smallest rule set that tests this possibility |
| What is the cheapest prototype? | Two inputs, one door, one delivery and a restart option | A prototype you can test repeatedly |
| What would change the plan? | After swapping roles, the same person still makes every key decision | Redistribute responsibilities and defer the second map |
| When should we add content? | Human behavior supports the hypothesis and a representative sample meets quality and cost targets | A clearly bounded next batch |

### 1.1 Assign responsibilities

| Role | Main duties | Deliverables and authority |
|---|---|---|
| Producer | Set creative direction, budget, quality standards and scope | Review actual play, approve batch production and external releases |
| Lead agent | Plan tasks, assign work, integrate, verify and hand off | Maintain the project index and brief, coordinate all edits to shared scenes, prefabs and project settings |
| Specialist agent | Design, implement or review within an assigned scope | Return artifacts, diffs, evidence, unresolved risks and recommendations. Leave shared records to the lead |
| Technical lead | Review architecture, core rules, data ownership and recovery plans | The producer can also fill this role. See Chapter 8 for the division of work |

Name one integration lead for each delivery. Specialists can investigate in parallel or edit separate files. When several changes affect one scene, the lead agent consolidates and applies them.

### 1.2 Turn design discussions into experiments

Resolve one disagreement per round that could change the next step. Each side should walk through the same situation and describe the action, cost, feedback and subsequent choice. For a factual dispute, run the smallest useful test. For a question of direction, the producer sets priorities. If both options are easy to reverse in the near term, choose a default and define when to revisit it.

A one-page design should explain at least the first minute of play, what failure means and why someone would try again. Prototype the assumptions that could change investment decisions first. Increase commitments only as new evidence comes in. When the core choice changes, revisit earlier experiments and approved spending.

### 1.3 Set the production rhythm

| When | Producer | Lead agent |
|---|---|---|
| Start of a round | State one goal, constraints, reserved work and a stopping point | Reconstruct the current state and list what to demonstrate and what could disprove the idea |
| During work | Handle exceptions affecting direction, budget or timing | Work within approved scope and preserve failure cases and recovery options |
| At delivery | Reproduce the key behavior and identify what is accepted and what needs testing | Verify the final version, update the brief and handoff, and highlight changes |
| Before the next round | Decide whether to continue, pivot, pause or cut scope | Update the authoritative record and prepare the next task |

Keep one primary deliverable in progress. Prepare the next task just far enough to identify dependencies. For later work, keep playable milestones, ordering constraints and possible cuts. Avoid committing to a full feature list before the first playtest. Trigger reviews when evidence or risks change and schedule them separately.

### 1.4 Track delivery status

| Status | Basis | Where to record it |
|---|---|---|
| Implemented | A design revision, asset, code change or build is available for inspection | Changed paths and version in the task handoff |
| Technically verified | Observed results in the specified environment match expectations | Test report, reproduction steps and untested areas |
| Accepted by the producer | The producer has explicitly accepted a specific version and scope | Stage history and brief |
| Next batch authorized | Work, spending limits and review points are clear | Current objective and, when needed, a formal decision |

Record all four independently. For example, the producer may accept a local networking experiment, leave cross-machine testing open and authorize only the next connection test.


### 1.5 Choose how much process you need

| Track | When to use it | Daily practice |
|---|---|---|
| `minimal` (default) | One core loop, one primary owner and reversible risks | Record rules and sequence in the one-page design and the technical baseline in PROJECT. Open a T for each delivery and review it once |
| `standard` | Interdependent systems, several implementers, maintenance across versions or expensive rework | Add a systems index, architecture, near-term roadmap and polish checklist. Create dedicated pages as risks warrant |

**When to switch** If another developer cannot determine the correct outcome from the one-page design, or a change already affects two systems, start with a short system page. Switch `Track` if dependencies keep growing. Check existing evidence and confirmed scope first. Leave missing sign-offs unevaluated. When returning to the minimal track, preserve useful records and past failures.

**Choose test depth separately.** Even a solo developer needs rigorous duplicate-submission and recovery tests for online saves. A one-line prompt change on a standard project may need only a check of the affected screen and language. Adjust staffing, documentation and test depth independently.

**Further reading** [GitHub template repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository) · [Create a repository from a template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) · [Unity and Codex](https://unity.com/blog/unity-plugin-codex)

## 02 Seven stages of development and acceptance

The stage tells you which question the team is tackling. Show progress through working results and evidence. The producer can limit the next experiment, request more testing or rework, change direction or stop.

### 2.1 The seven stages at a glance

| Stage | Minimum on the minimal track | Minimum on the standard track | What to review |
|---|---|---|---|
| 01 Concept and direction | One-page GDD | Same | A choice with a cost |
| 02 Systems design | Reuse the GDD | Systems index (map) | Rules and failure cases |
| 03 Technical setup | Baseline in the project index | Architecture (arch) | A reproducible Unity environment |
| 04 Pre-production | T, playtest record or vertical slice | Playtest record or vertical slice, plus a roadmap | One round and grounds to continue |
| 05 Production | T | T | A playable increment and regression checks |
| 06 Scope freeze and polish | T or polish checklist | Polish checklist (polish) | Frozen scope and quality |
| 07 Release and support | Candidate record (release) | Same | A recoverable delivery |

**Minimal track** Once Stage 01 is settled, fold the Stage 02 rule walkthrough and Stage 03 setup into the first approved experiment and deliver a prototype in Stage 04. Preserve essential facts and untested areas when combining checks. Address unresolved blockers and paused work explicitly. Production and polish can each use a T for the main deliverable.

**Standard track** As system dependencies, shared implementation or maintenance across versions get more complex, define the systems, architecture, production sequence and polish checklist in order. Update only what has changed in valid existing records. Both tracks can use a vertical slice for the Stage 04 review, with existing playtest records linked as supporting material.

### 2.2 Concept and direction

**Deliverable** A one-page game design. Check project constraints and the first player situation before starting. Consult previous material only when reuse is explicit.

**Design discussion** Identify the target player, setting and intended emotion. Walk through the first minute and offer at least two actions in the same situation, each with a cost. Describe the feedback and how it changes the next move for each action. If all you have is a theme, visual style or list of features, work through a concrete action first.

**Freeze the first round's scope** Separate what to keep, what to avoid and what to exclude this round. Make each requirement directly verifiable in a future build. Turn vague adjectives into observations. To test “tense,” for example, watch whether players take a riskier shortcut as the timer runs down.

**Review and revision** The producer should be able to describe a round, explain why someone would replay it and define the smallest experiment, stopping conditions and exclusions. Return to one player situation to resolve disagreements. You can continue comparing drafts while deferring implementation and technical commitments.

### 2.3 Systems design

**Deliverable** Core rules, dependencies and the first counterexample. Check the choices, consequences, requirements and failure signals in the one-page design before starting.

**Walk through the rules** Trace a normal case, a boundary case and a failure. Identify invisible but essential systems such as resets, round identity, duplicate events and scoring order. When rules conflict, first determine whether player entitlements or outcomes are affected. If existing principles already determine the behavior, capture it with a counterexample test.

**Experiments** For questions about sequence or probability, start on paper or simulate with fixed inputs. For controls, camera or networking, run an isolated experiment in Stages 03 and 04. Set the failure threshold before seeing the results. Open `trial/X1` only for an experiment that needs independent retesting.

**Review and revision** Use the same rules to explain the normal case and the counterexample. Identify the risk to test first. Give units and examples for numerical rules. Clarify only gaps that affect outcomes. Return to 01 if the core choice fails. Isolate technical uncertainty in a single experiment.

### 2.4 Technical setup

Confirm module ownership, who integrates shared files and what Git should ignore. Section 5.6 lists duties by stage, and Chapter 7 of Volume 2 gives locations. Preserve the layout of an existing project wherever possible.

**Deliverable** A reproducible Unity baseline. Check core rules, the first technical risk, target devices, actual project version and package dependencies before starting.

**Set up the project** Check the existing project and device requirements, choose an available editor and rendering pipeline, and record the root, versions and dependency lock. Establish a recoverable baseline. Start and stop an empty scene, compile scripts and run a minimal assertion or equivalent manual check. Identify the entry point, how to run and exit, and how to recover.

**Design boundaries** Trace one action through the architecture. Who receives input and checks validity? Who alone can write state? When does the display refresh, and who clears old state? Record known constraints and adjustable interfaces, then revise them in light of failures after the first prototype. If the editor will not open, preserve console output and a minimal reproduction. Avoid changing the engine version, pipeline and dependencies all at once.

**Review and revision** Reproduce startup, verification and rollback in the specified environment. Support key technical boundaries with evidence and distinguish missing environments from substitute checks. Narrow the experiment if the environment or a critical risk remains unresolved. Paper prototypes are fine. Only actual Unity runs can pass a Unity runtime check.

### 2.5 Pre-production

**Deliverable** A repeatable round and evidence for a decision to continue. Check the one-page design, technical baseline, latest experiment, known issues and essential player experience before starting.

**A prototype tests the experience.** Make sure players can repeatedly enter, choose, see feedback, finish and restart. Mark each requirement in the initial plan as implemented, missing, broken or untested and provide a way to reproduce it. First confirm players can operate the game, then check whether they understand the rules and finally observe whether the key trade-off actually occurs. If a graybox obscures the consequences of an action, add the necessary camera work, sound and feedback first.

| Decision | Evidence | Next step |
|---|---|---|
| Continue | The key choice is observable and evidence supports further investment | Check whether production can repeat the result at target quality |
| Pivot | A counterexample challenges a key assumption and a low-cost alternative remains | Keep what works and change one major variable |
| Pause | The key choice fails and alternatives exceed scope | Save the baseline, evidence of failure and restart conditions. Stop production |
| Unevaluated | An actual run, participants or key evidence are missing | State the gap and smallest useful follow-up test. Leave the experience undecided |

**A vertical slice tests production.** If the first release involves many levels, an art pipeline, synchronization across devices or costly rework, select a representative segment and integrate mechanics, interaction, assets, performance and recovery. Shorten the segment while maintaining target quality. Compare it with the benchmark on the same device from the same camera position. Measure one-time setup, per-item production, integration, rework, waiting and expenses separately. A small one-off game can proceed from a verified prototype. Keep unresolved slice failures visible.

**Prepare for production** Order playable milestones and identify what to cut first. Detail only the current and next tasks. Name the first card after a player-visible outcome, such as “After a delivery, every participant sees the score increase exactly once.” Break that down into input, adjudication, UI and retesting. Make each part testable and review the whole card after final integration.

**Review and revision** Reproduce a round and check each requirement. Recommend continuing, pivoting, pausing or leaving the result unevaluated. Before batch production, check benchmark quality, unit cost and the smallest valid group of human players. Separate technical faults from experience issues. Limit unverified social interactions to experiments. Repair any failed critical criteria in an existing slice first.

### 2.6 Production

**Deliverable** One playable increment and regression evidence. Check approved scope, remaining allowance, samples, system specifications, the current card and open items from the previous batch before starting.

**One complete cycle** Confirm current rules and dependencies → write acceptance and failure criteria → assign owners and reserve paths → implement the smallest change → have the lead agent integrate → retest the final version → report against each criterion → let the producer accept, request revisions or cut scope.

**Compare on the same version** Use the same inputs, camera position, device and random seed where needed. Check new behavior, the existing main path and affected boundaries. Replay failure cases before adding other seeds to guard against a fix that works for only one sample. If implementation diverges from the original rule, explain the cause and impact before updating the rule or implementation as approved.

**Individual work and scaling up** Work within the scope explicitly approved for each item. Tie batch production to a Stage 04 sample and a quantity limit. Deduct each batch from the allowance. Stop expanding when the allowance runs out or assumptions change. The producer can accept this batch and defer the next one.

**Review and revision** The batch meets its acceptance criteria and existing paths still work. Before wrapping up, ensure the game is playable from start to finish, launch and restart checks pass and no known critical issues remain. If a check fails, pause new content and repair or roll back to the last playable build. Return to 02 for scope changes and 04 for benchmark changes.

### 2.7 Scope freeze and polish

**Deliverable** A frozen scope list and final quality evidence. Check the requirements in the one-page design, playable build, current batch, playtest records and open defects before starting.

**Review only scope in the first pass.** Compare commitments side by side with the running build. Propose cuts first for expensive work that has yet to start and contributes little to the core loop. Describe effort saved, visible effects on players, material or data dependencies and restoration conditions. Remove features only with producer confirmation.

**Address only quality in the second pass.** Fix blockers such as crashes, corrupted progress and an impossible main path first. Then address incorrect feedback, readability, waiting, performance and accessibility. Verify first launch, a complete playthrough, restart and exit on target hardware. Check input methods, aspect ratios, text, languages and volume feedback for the intended release. Defer new gameplay ideas after the freeze to the next version.

**Review and revision** Required features are playable and critical blockers are resolved. Evidence covers launch, restart, the main path on target devices and the intended multiplayer environment. Identify remaining risks and support owners. Keep new features out of polish. Return to 02 or 04 for gameplay changes and 05 for implementation issues, then retest affected paths.

### 2.8 Release and support

**Deliverable** Candidate and delivery records tied to an artifact. Check frozen scope, exact source revision, target platform, test evidence, permissions and open issues before starting.

**Build a candidate** Create a uniquely numbered package from traceable code, assets, package lock and settings. Record platform, configuration, build number, artifact location and checksum. Test fresh installation, upgrades, a full playthrough, exit and relaunch, data compatibility, target-device performance and recovery on that same package. Assign a new candidate number whenever the build contents change.

| Delivery status | Required facts | Where to stop |
|---|---|---|
| Candidate ready for review | The commit, artifact, checks and gaps map to each other | Wait for acceptance of the specified scope |
| Internal project complete | Source, dependencies, build and instructions can be recovered from the archive. Target hardware was retested and open items have owners | Stop here if the project requires only internal delivery |
| External delivery authorized | The producer approved the specific version, channel, scope and timing. Platform requirements are verified | Obtain the respective permissions for upload, submission and public release |
| Delivered | Actual receipt, channel visibility and a post-delivery launch record are available | Record the support contact, monitoring owner and rollback triggers |
| Maintenance or archive | A recoverable version is archived and remaining issues have a plan | Open a new T for a hotfix, retest and assign a new candidate number |

**Post-release incidents** Preserve the affected version, impact and reproduction conditions first. Distinguish reversible client releases, irreversible data changes and online service configuration. Check available rollback permissions and compatibility before carrying out approved actions. After a fix, rerun affected paths and append the actual delivery receipt.

**Review and revision** The candidate has a verifiable artifact, compatibility results, residual risks, rollback steps and an owner. Actual delivery requires separate evidence. Return blockers to 05 for repair and repeat polish. Create and retest a new candidate when an artifact changes. Without release authorization, limit work to approved internal archiving.

### 2.9 Layers of multiplayer verification

| What to test | Method | What the evidence can establish |
|---|---|---|
| Rules | Paper walkthroughs, one person controlling multiple roles, scripts or bots | Whether deadlocks, duplicate scoring or one person doing everything are possible |
| Synchronization | Use multiple instances or separate devices for live networking, check input ownership for local multiplayer and simulate duplicate submissions for asynchronous play | State consistency for specific versions, devices and network conditions |
| Social interaction | Assign core roles to different people, then swap roles and retest | Whether roles influence each other and waiting, cooperation or competition works as intended |
| Target scale | Run a full match with the intended player count, devices and environment | Pacing, stability and resource use at full capacity |

When too few people are available, approved reversible experiments can continue during pre-production. Keep the actual participant count, missing roles and unverified conclusions in the brief. Before expanding production from Stage 04, obtain technical evidence for the current version, a playtest record for the smallest valid group of people and explicit approval. Complete target-scale checks before Stage 06 ends. Repeat the relevant checks if a new build affects the experience.

**A short test** Allow 20 minutes for a two-player cooperative prototype. Explain the goal for two minutes, then play two six-minute rounds, swapping roles in the second. Spend the final six minutes asking each person separately when a teammate made them change their decision. Record action times, roles, actual behavior and differing explanations. Separate observation from inference.

**Further reading** [Unity's one-page design method](https://unity.com/blog/one-page-game-design-document) · [Core game loop](https://unity.com/blog/find-your-core-game-loop) · [Release checks](https://unity.com/blog/when-is-your-video-game-ready-to-publish) · [Unity cooperative prototype](https://docs.unity.com/en-us/multiplayer/quickstarts/casual-co-op-quickstart) · [Competitive prototype](https://docs.unity.com/en-us/multiplayer/quickstarts/competitive-quickstart) · [Unity playtesting guide](https://unity.com/blog/how-to-playtest-your-first-video-game)

## 03 Documentation, handoffs and decisions

Use the producer brief to see results, decisions and personal time commitments. Use the project index to find work in progress. Give each rule, task and authorization one authoritative source and reference it elsewhere to keep documents consistent.

### 3.1 When to create documents

| Document | When to create or update it | What to avoid |
|---|---|---|
| `AGENTS.md` | Supplied at startup. Revise when standing rules or recurring mistakes change | Project progress, one-off tasks and vague requirements |
| `PROJECT.md` | Supplied at startup. Sync at delivery, takeover, version changes and reviews | Detailed rules, raw logs and full transcripts of every reply |
| `brief/Brief.html` | The lead agent generates it from verified records for the producer to read directly | Manual page edits, guesses about hours and hidden test gaps |
| `Docs/Design/GDD.md` | Create once you can describe the core situation. Update the one-page design when direction changes | Feature wish lists, exhaustive lore, architecture and technical logs |
| `Docs/Handoffs/T<number>.md` | Create before starting independently resumable work. Use it through retesting and handoff | Opening a new task for each message or copying entire old requirements |
| `Docs/Decisions/D<number>.md` | Create for significant trade-offs across tasks, costly reversals or specific approvals that need an audit trail | Routine questions, deductions from existing rules and unbounded approval |

Choose system, architecture, roadmap, playtest, slice, polish and candidate records according to Chapter 2. [Volume 3, Chapter 3](Reference.md) covers each type's path, audience, required content, exclusions, update triggers and examples. Create specialist materials only when actual work calls for them.

### 3.2 Task handoffs

Assign one T number to a piece of work that can be paused, resumed and accepted independently. `Docs/Handoffs/T3.md` is the handoff record for task T3. Keep the same number for follow-up questions, failed attempts, retests and changes of owner.

1. **Recover the current state.** Check `PROJECT.md` for records being edited, unfinished work, recent tasks and pending decisions. Check the branch, commit, staging area, unstaged changes and untracked files. Without Git, use a dated snapshot of paths.
2. **Define scope.** Record the goal, owner, writable paths, files reserved for the developer, current version and completion criteria. Assign distinct numbers to parallel workspaces in advance.
3. **Save progress.** Add a checkpoint when an experiment yields a result, an approach fails, work stalls, a high-risk operation is imminent or ownership changes. Preserve the last successful step and the reason for failure.
4. **Integrate and verify.** The lead agent inspects the actual diff and lists expectations, observations, untested areas and evidence paths separately. Subagents submit only their changes and findings for this task.
5. **Close the round.** Record uncommitted work, the first actionable next step and how to recover. Sync the brief. Remove completed tasks from `Active` and keep their original files.

### 3.3 When to record a decision

Use a D number for formal decisions involving major trade-offs across later tasks, expensive reversals or authorizations whose scope must remain traceable. Check current rules and subsequent revisions before using this table.

| Issue | Where to save it | How to handle it |
|---|---|---|
| Boundary behavior implied by existing rules | Acceptance case or automated test | Add a counterexample and cite the basis |
| Local gameplay clarification | GDD or system section | Update the current rule and keep a short explanation if needed |
| Temporary parameter or experience awaiting observation | Playtest plan | State the trial value, observation metric and review conditions |
| Reversible implementation choice | T record or commit message | Explain the impact and how to undo it |
| Core trade-off or specific authorization | Formal record such as `Docs/Decisions/D01.md` | Record alternatives, rationale, evidence, impact, decision maker and conditions for reconsideration |

**Grouping decisions** Combine details that share a rationale and must be reversed together. Keep separate evidence for options that can be accepted or rejected independently. Record routine acceptance in stage history. Reserve `proposed` for formal proposals that actually need a producer decision now.

**Example** If each item can score only once per round, resending after a disconnect is a test case. If the item can respawn, first check the identity rules to see whether it can score again. Ask the producer to set a principle if the rules leave this open and the choice could change the winner.

### 3.4 Applying and revising decisions

| Status | Meaning | Lead agent action |
|---|---|---|
| `proposed` | Awaiting a decision | Add the recommendation, alternatives, cost of delay and latest decision point to the brief's action list |
| `accepted` | Explicitly approved | Update the same ID with the decision maker, version, date and rationale. Sync related rules and tests |
| `rejected` | Explicitly declined | Preserve the original proposal, grounds for rejection and impact on later work |
| `superseded` | Fully replaced | Reference the original ID in the new decision's `Supersedes` field. Update the old status once the new decision takes effect |

Questions, silence and passing tests never establish approval. For a partial amendment, cross-reference both records in `Timeline` and state what remains valid. Use `scale` to expand production and `revoke` to withdraw authorization. Record the applicable build and the scope explicitly confirmed by the producer. Use `release` to specify the channel, recipient and action for external operations.

**Legacy records** Keep the original IDs of responses, requirements, acceptance cases and project decisions. Reference legacy master tables by path, section and original ID in `Sources` and the handoff body. Use only D IDs with their own record files in `Decisions` and `Supersedes`. Enter `-` when no file applies. Old questionnaires can stay in their original form.



### 3.5 When the design changes

1. **Locate the current rule.** Give one example each of the old and new behavior. Identify whether the change affects player experience, hard-to-reverse investments or external commitments.
2. **Trace the impact.** Follow the rule through state owners, data, interfaces, assets, test cases, builds and approved scope. Use one T to distinguish affected areas, unchanged areas and items needing review.
3. **Update the authoritative source.** Change the rule first, then the implementation and tests. Preserve the original conditions and results of completed experiments. Explain why any evidence is invalid and keep failure samples.
4. **Rebuild the evidence.** Assign a new build number and retest affected paths. When needed, append `reopen` to stage history, withdraw invalid approvals to scale, update the brief and explain the impact on existing work.

**Example** Allowing a battery to respawn in the same round might conflict with deduplication by item ID. First decide whether the new instance can score. If it counts as a new item, update the identity definition, synchronization messages and resend tests. If it remains the same item, keep the rule and add a respawn counterexample. Create a formal decision only if the identity principle affects multiple systems or carries a significant cost.

### 3.6 Handoff quality

A new session should be able to answer five questions without reading the entire history. What can the current version do? Who has reserved which paths? What did the last failure rule out? Which results still lack evidence? How can the next step be reproduced, and where should it stop? Fill gaps in the original records first.

**Reading order** Applicable instructions → project index → current T or relevant material → related rules and active D records → location of the latest evidence. Trace older originals only if conclusions conflict. Keep pointers to raw models, long logs, historical screenshots and closed tasks, opening them as needed.

## 04 Producer brief and reviews

`brief/Brief.html` is the most recent successfully generated project snapshot. The lead agent maintains the summary and evidence. The producer uses them to plan playtests, reviews and decisions. Manage calendars and staffing separately.

### 4.1 How to read the brief

| Order | Check | Review action |
|---|---|---|
| 1 | Update date, design revision or build number | Confirm the report matches the item under review |
| 2 | Changes this round, launch point and reproduction steps | Try the main change first, then inspect technical details |
| 3 | Pending decisions, blockers and items awaiting acceptance | Review alternatives, impact, recommendation and decision deadline |
| 4 | Evidence and gaps by area | Distinguish completed work, environmental limits and untested areas |
| 5 | Producer time and next steps | Estimate immediate work, work requiring others to attend and external waits separately |

For example, allow five minutes for a decision and 15–25 minutes for a two-player test and debrief. The producer's total commitment is 20–30 minutes. List recruitment delays and agent execution time separately.

### 4.2 Acceptance and scope control

Stage indicators in the brief reflect explicit sign-off records. Click a stage to see expected deliverables and expand an area to inspect evidence and gaps. Copying a reply creates a draft only. Once the producer submits a decision, the lead agent updates the records and regenerates the brief.

**Example of partial acceptance**

```text
Review target    V0.5, task T3
Accepted         Both local clients agree on scores. Restarting invalidates old requests.
Untested         Cross-machine connections and cooperation between human players
Authorized next  Verify launch and exit on a second device only. Review after reporting results.
```

If technical checks pass but the core experience still needs judgment, keep the area marked “Awaiting acceptance.” Mark the stage as passed only when all acceptance criteria are met. When returning to a previous stage, keep old evidence and flag invalidated conclusions for review.

### 4.3 Reporting exceptions and running retrospectives

Report major risks to core gameplay, privacy, saves, costs, delivery scope or public release as soon as you discover them. Describe the impact, steps already taken, pending questions and independent work that can continue.

At the end of an iteration, the lead agent summarizes actual results, supporting evidence, untested areas, pending decisions and next steps. If the same mistake recurs, prioritize adding one actionable check or repeatable acceptance case.

### 4.4 Consistent status reporting

| Status | What it means for the producer |
|---|---|
| Failed | A required condition has failed. Start with reproduction, impact and recovery |
| Unevaluated | Key evidence is missing, stale or awaiting owner review. Decide whether to allow a limited experiment |
| Reservations | A known risk or blocker needs attention. Preserve the impact and review conditions |
| Ready for review | The owner submitted current evidence and acceptance review can begin |
| Acceptance recorded | Confirmation exists for a specific scope. Check untested items and the limits of the next step |

The brief separates the latest increment, past acceptance, current evidence and pending decisions. Failure takes priority over unevaluated status, which takes priority over reservations. Earlier sign-off never automatically approves a new version. Plan the producer's time using task-specific ranges and avoid converting stage numbers into a percentage complete.

**Further reading** [OpenAI development workflow tutorial](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex)

## 05 Code quality and verification

Let the potential consequences of a change determine the scope of verification. Define expected behavior and failure conditions before choosing test levels for acceptance. Report passes, failures, skips, zero tests discovered and missing reports separately.

### 5.1 Classify risk

| Change | Basic checks | Additional checks |
|---|---|---|
| Text, layout or local parameter | Review the diff and in-game result | Relevant resolutions, languages and input methods |
| Gameplay rule | Normal cases, boundaries, counterexamples and repeated input | Add Play Mode tests for clocks, events or lifecycle changes |
| Scene, prefab or interaction | Compilation, console, component references, exit and re-entry | Check listener and state cleanup after switching roles or restarting |
| Networking, saves or shared state | Independent review, exceptional paths, compatibility and recovery plan | Compare readings across clients, test real networks, upgrade and restore copies of saves |
| Release candidate | Build from a known commit and run a full playthrough on target hardware | Clean installation, critical performance metrics, rollback and residual risks |

### 5.2 State ownership and double scoring

Consider task T3 in the fictional cooperative game *Battery Couriers*. Two players deliver the same battery to the destination. The system must award points for that battery only once in the round.

```text
The interaction layer submits a request (round ID, item ID, actor)
  → The authority checks the current round, actor permissions and item state
  → The first valid delivery updates the score
  → Each client reads the result and updates the UI and sound effects
```

Start debugging by comparing the authoritative total, client state and display events. If the total is correct but the sound plays twice, inspect subscriptions and event dispatch. If the total already increased twice, changing the UI animation cannot fix scoring.

### 5.3 Acceptance cases

| Level | Inputs and conditions | Expected outcome |
|---|---|---|
| Edit Mode | Deliver A, A, B in sequence in round 7 | Running totals of 1, 1, 2 |
| Edit Mode | In round 8, receive A from round 7 before A from the current round | Running totals of 0, 1 |
| Edit Mode | An unauthorized player delivers A, then an authorized player delivers A | Reject the first attempt and award points for the second |
| Play Mode | Enter and leave the trigger repeatedly, reload the scene and deliver again | Each valid delivery fires once. Old listeners stay inactive |
| Multiple processes | Both clients deliver A simultaneously. Reverse request order and simulate latency | The authority and both clients all finish with a score of 1 |

Use Unity Test Runner or existing project commands to save case names, version, execution environment and results. Provide manual reproduction steps where automation is unavailable. Report test script compilation errors separately from failed behavior assertions.

### 5.4 Performance and continuous integration

Set performance budgets for the target device, representative scene and load. A full frame takes about 16.7 ms at 60 FPS and 33.3 ms at 30 FPS. Hold the device, build, play route and sampling duration constant. Compare typical and slow frame times, peak memory, load times and network metrics.

Keep reproducible critical cases during prototyping. Once the workflow stabilizes, include compilation and quick regression tests in routine commit checks. Add dedicated tests for changes to scenes, networking or saves. Verify the environment, licenses, credential management and costs before configuring continuous integration (CI).

### 5.5 Implementation and independent review

| Area | Questions to answer before merging |
|---|---|
| Responsibilities | Which component owns the state? Which code can only read it or express intent? Who resets it? |
| Testability | Can pure rules be verified outside the scene? Can random sources, clocks and inputs reproduce a failure? |
| Lifecycle | Are subscriptions paired with unsubscriptions? Can destruction or restart end old coroutines, timers and asynchronous callbacks? |
| Data and assets | Can you trace defaults, units and ranges? Will serialized field changes break existing scenes or saves? |
| Dependencies | Is a new package or public interface necessary? Are its version, scope, alternatives and recovery costs clear? |
| Correctness | Are expectations explicit for normal use, rejection, retries, requests crossing rounds and simultaneous actions by several participants? |
| Review | Did the reviewer inspect the actual merge diff? Can others reproduce findings from the paths, inputs and outcomes? |

**Verification order** Start with compilation and the console, then run rule, scene and integration checks. Wait for the editor to finish reloading before checking the actual project and scene. For visible changes, record where to find a screenshot or short recording from the player's camera. For input and dynamic feedback, record the actions and results. Verify the final candidate as a target-platform build. A screenshot alone cannot establish interaction or audio feedback.

**Minimal report example**

```text
Target      T3 / V0.5 / two processes on one machine
Input       Deliver A, A, B in round 7, then resend an old request after restart
Expected    Totals of 1, 1, 2. Ignore the old request after restart
Observed    Both clients matched expectations
Evidence    T3 Checks and the report location
Gaps        Second device, different networks and human players swapping roles
```

**Further reading** [Testing in a Player](https://docs.unity.com/en-us/engine/6000.7/manual/programming-environment/test-framework-introduction/running-tests/workflow-run-playmode-test-standalone) · [Build Profiles](https://docs.unity.com/en-us/engine/6000.7/manual/building-and-publishing/build-settings/build-profiles-reference) · [Profiling a target device](https://docs.unity.com/en-us/engine/6000.7/manual/analysis/profiler/profiling-applications/profiling-target-device) · [Unity test modes](https://docs.unity3d.com/Packages/com.unity.test-framework@1.4/manual/edit-mode-vs-play-mode-tests.html) · [Command reference](https://docs.unity.com/en-us/unity-cli/reference/editor-project-commands)

### 5.6 Plan the project layout during the first implementation

A directory structure should answer three questions. Where do new files go? Which changes need testing together? Who integrates conflicting changes? The template separates first-party, third-party, test and editor code. The lead agent applies those boundaries to the actual project during technical setup. This works for multiplayer and single-player games in 2D or 3D.

| When | Lead agent deliverable | Producer decisions |
|---|---|---|
| 01–02 Design | Keep design materials outside Assets. Identify any existing project and constraints to preserve. | Decide core gameplay, target devices and investment scope. Wait for implementation approval before creating an empty project. |
| 03 Technical setup | Confirm the Unity root, version, pipeline, entry point, writable paths and test commands. Run the layout check and record results in Baseline. On the minimal track, confirm the same details during first implementation. | Decide on costs, migration, long-term dependencies or platform changes. |
| 04–05 Pre-production and production | Identify the module owner, writable paths and integrator for each task. Move content to Shared once a second real caller demonstrates reuse. | Review visible outcomes and decide whether to expand. |
| 06–07 Polish and delivery | Check packages, assets, references and test counts in a clean checkout. Verify the actual build on the target platform. Check references and recovery points before removing samples. | Confirm known defects, authorized scope, launch and rollback conditions. |

**Example** Keep inventory rules, the inventory panel and default capacity settings together in `Runtime/Features/Inventory/`. Put tests in `Tests/EditMode/Inventory/`. Move an icon to `UI/Icons/` when both the store and inventory use it. The task record is enough for file choices local to a module. Consider a D record when introducing a shared save format, changing package boundaries or migrating GUIDs in bulk.

**Division of work** The gameplay engineer writes only the inventory rules and the test engineer writes only the corresponding tests. The lead agent integrates shared scenes, prefabs and dependencies. Artists can deliver source files and previews, while the game imports only approved runtime files. Back up the originals separately. Complete the integration receipt only after Unity import and verification from the player's camera.

**Maintenance** Several feature folders can share one assembly. Split assemblies for actual compilation isolation, platform dependencies or testing needs and check references afterward. Avoid moving an existing project just to match a new template. Unity special folders and fixed vendor paths take priority. See [Unity project organization](https://unity.com/how-to/organizing-your-project) and [asset metadata](https://docs.unity.com/en-us/engine/6000.0/manual/assets-and-media/import-assets/asset-metadata).

## 06 Version control with Git

These examples use `main` as the primary branch and assume the Unity project is under `Game/` in the repository. Work through the commands in order after confirming the actual branch, paths and permissions. Follow the existing review process in repositories that use pull requests.

### 6.1 Working tree and project baseline

| Check | Command | Purpose |
|---|---|---|
| Repository root | `git rev-parse --show-toplevel` | Detect an enclosing repository and avoid accidental nesting |
| Current working tree | `git status --short --branch` | Inspect the branch and modified, staged and untracked files |
| Unstaged diff | `git diff` | Show unstaged changes in tracked files |
| Staging area | `git diff --cached` | Check everything included in the next ordinary commit |
| Commit history | `git log -5 --oneline --decorate` | Locate the baseline, branches and existing tags |

Run `git init -b main` only after confirming that a new independent repository is needed. Preserve uncommitted work in existing repositories first. If someone else's work is staged, coordinate with them or use a separate working tree.

**Track in version control** Include `Assets/` under the Unity root and the `.meta` files for its assets and folders, `ProjectSettings/`, `Packages/manifest.json`, the generated `packages-lock.json` and any embedded packages the project uses. Review collaboration rules, scripts and documents, then commit them by path.

**Exclude from version control** Ignore `Library/`, `Temp/`, `Logs/`, `Obj/`, personal editor settings and build output. Never commit private keys, tokens, unauthorized assets or playtest records containing personal information. Adding an ignore rule leaves already tracked files under version control.

The template supplies root-level ignore and text rules. Check differences against the actual directories of older projects. Preserve existing GUIDs when moving Unity assets, preferably through the Project window. Check visible metadata and text serialization settings. Review bulk reserialization of an older project separately.

### 6.2 Commit and merge

**Create the initial version.** This example assumes a new project with existing files whose contents have been reviewed.

```bash
git status --short --branch
git add -- .gitignore .gitattributes Game/Assets Game/Packages Game/ProjectSettings AGENTS.md PROJECT.md
git diff --cached --stat
git diff --cached --check
git diff --cached
git commit -m "chore: record project baseline"
```

**Create a task branch.** Check that the working tree and staging area are as expected. Save your work in the editor before switching branches.

```bash
git status --short --branch
git diff --cached
git switch main
git switch -c fix/t3-single-score
```

**Commit the implementation.** Reproduce the T3 scoring defect, make the change and run the cases in Section 5.3. Here, `Delivery.cs` already exists. The test script and its metadata are new.

```bash
git status --short
git diff
git add -- Game/Assets/_Project/Runtime/Features/Delivery/Delivery.cs Game/Assets/_Project/Tests/EditMode/Delivery/DeliveryTests.cs Game/Assets/_Project/Tests/EditMode/Delivery/DeliveryTests.cs.meta
git diff --cached --stat
git diff --cached --check
git diff --cached
git commit -m "fix: count a delivery once per round (T3)"
```

`git diff --cached --check` helps detect whitespace errors and conflict markers. Check separately for accidental changes to the main scene, package lock or project settings. Review individual changes in plain text with `git add -p`. Keep references intact in serialized Unity assets.

**Merge and retest.** Use these steps in a repository that permits local fast-forward merges. If a fast-forward fails, preserve both sets of commits, resolve the divergence according to repository conventions and verify again.

```bash
git log --oneline main..HEAD
git diff --stat main...HEAD
git switch main
git merge --ff-only fix/t3-single-score
git status --short --branch
```

**Tag a reproducible version.** Recheck the entry scene, references and target cases in Unity. Confirm the final commit before tagging. Choose a new name if a tag already exists.

```bash
git tag -a playtest-05 -m "T3 double delivery verified"
git log -1 --oneline --decorate
```

A tag identifies a source snapshot. For a build artifact, also record the platform, configuration, build number and storage location. Check access scope, asset distribution rights and push authorization before syncing a remote. Include the purpose, key changes, actual tests and rollback steps in a pull request summary.

### 6.3 Parallel work and recovery

Pin read-only reviews to a commit or stable diff. For independent implementation, create a working tree with `git worktree add -b art/b01 ../Relay-art main`. The new directory checks out the specified commit and excludes current uncommitted changes. Allow disk space and import time for Unity to create a separate cache there.

| Situation | Response |
|---|---|
| File staged by mistake | With an existing HEAD, run `git restore --staged -- <path>` and verify the working copy is intact |
| Temporarily inspect an older version | Use `git worktree add --detach ../Relay-check playtest-05` at an unused path, leaving the original working tree unchanged |
| Incorrect commit on a shared branch | Verify the target on a clean branch, use `git revert <commit>` to create a reversing commit and retest. Confirm the mainline separately for a merge commit |
| Scene or prefab conflict | Have the designated owner inspect both changes, use UnityYAMLMerge if needed, then open the scene and check components and references |
| Model or texture conflict | Preserve both files for the asset owner to reconcile. Assign a single writer going forward |
| Growth in large binary assets | Check remote and CI support and quotas for Git LFS before configuring it by path. Assess migration of existing history separately |

GitHub templates cannot contain files stored with Git LFS. Decide where source files belong before enabling LFS in an independent game repository. The template ignores `ArtSource/` at the root by default. To track it, adjust the ignore rule and verify provenance first. In a game already using Git LFS, set the source art pattern with `git lfs track "ArtSource/**/*.psd"`, review and commit `.gitattributes`, then verify actual tracking with `git lfs ls-files`.

### 6.4 From template to new game

Each new repository receives a starting snapshot of the template. Later template changes do not propagate automatically to existing games. When upgrading, compare project instructions, skills, role configurations and tools separately. Run checks on a copy. Preserve the game's PROJECT, Docs, brief and actual project.

Keep behavior, tests and related rules for a feature in traceable commits wherever possible. Review large binary imports and broad formatting changes separately. If a handoff cites a commit, record the baseline after committing the code to avoid referring to the document's own future commit. Retest the final diff after merging. A successful check in a separate working tree covers only that version.

**Further reading** [Unity version control](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/project-configuration/version-control/versioncontrolintegration) · [Editor serialization settings](https://docs.unity.com/en-us/engine/6000.7/manual/unity-editor/editor-settings-reference/comp-manager-group/class-editor-manager) · [GitHub's Unity ignore template](https://github.com/github/gitignore/blob/main/Unity.gitignore) · [Git ignore rules](https://git-scm.com/docs/gitignore) · [Unity metadata](https://docs.unity.com/en-us/engine/6000.7/manual/assets-and-media/import-assets/asset-metadata) · [Package lock file](https://docs.unity.com/en-us/engine/6000.0/manual/packages-list/dependencies-lp/upm-conflicts-auto) · [Git diff](https://git-scm.com/docs/git-diff) · [restore](https://git-scm.com/docs/git-restore) · [merge](https://git-scm.com/docs/git-merge) · [revert](https://git-scm.com/docs/git-revert) · [worktree](https://git-scm.com/docs/git-worktree) · [Unity Smart Merge](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/project-configuration/version-control/smart-merge) · [Configure Git LFS](https://docs.github.com/en/repositories/working-with-files/managing-large-files/configuring-git-large-file-storage)

### 6.5 Licensing, privacy and distribution boundaries

Treat the template and each new game as independent releases. Keep the template's MIT notice with applicable files. Rights holders decide how to license new game content. Prototypes can remain private. Before making a game repository public, review commit identities, history, releases, examples and build artifacts. Explain which licenses cover which content on the home page.

Keep the source, version, scope of use and evidence ID for each external dependency. Store contracts, invoices, playtester identities and tool credentials in controlled locations. Limit the producer brief to risks affecting the decision and the next decision needed. Build external releases from a reviewed file list. Exclude live studio dashboards and production libraries. See the [MIT license](https://opensource.org/license/mit) and [GitHub licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).

## 07 Specialist roles and asset management

The lead agent owns the entire delivery. Use subagents only when specialist judgment, independent review or parallel work can reduce waiting or rework. The starter package lists 19 preset roles in `Team.md`, with their configurations in `.codex/agents/`.

### 7.1 Assign work

| Work | Relevant roles | Expected response |
|---|---|---|
| Gameplay trade-offs and playtesting | `game_designer`, `playtest_lead` | Behavioral hypothesis, counterexample and minimal observation plan |
| System coupling and networking | `architect`, `netcode_engineer` | Write permissions, state transitions, recovery from failure and costs |
| Implementation and integration | `gameplay_engineer`, `ui_engineer` | Patch within the designated directory, verification results and integration requirements |
| Art sample | `art_director`, `model_artist`, `technical_artist` | Comparison from the target camera, candidate assets, import settings and performance impact |
| Testing and review | `test_runner`, `slice_reviewer` | Failure steps, risk locations, evidence and retest requirements |

Include the task ID, writable scope, read-only dependencies, acceptance method and stopping conditions in each assignment. Investigations are read-only by default. Specialists return results to the lead agent for verification.

```text
Task T3    Find the source of double scoring
Scope      Inspect the delivery entry point, score writes and restart logic in read-only mode
Limits     Keep the editor closed and leave all files unchanged
Return     Call path, minimal reproduction steps and hypotheses awaiting runtime checks
```

### 7.2 Reasoning effort and usage

Use these allocations to estimate task needs. The main session retains the client setting and can use Ultra for complex trade-offs. Preset roles follow their respective model and reasoning settings. Ordinary subagents default to Medium in this project. The configuration permits up to three concurrent child threads per session. Actual availability depends on the client, project configuration and account permissions.

| Stage | Work requiring deeper judgment | Work with established review criteria |
|---|---|---|
| 01 Concept | High for core choices and counterexamples | Light for extracting confirmed items |
| 02 Systems | High for trade-offs, extreme values and rule conflicts | Medium for predefined walkthroughs |
| 03 Technical setup | Extra High for cross-system architecture, compatibility or migration | Medium for tracing calls and checking dependencies |
| 04 Pre-production | High for interpreting playtests, failed mechanics and sample deviations | Medium for trials with clear specifications |
| 05 Production | High for cross-system review and difficult regressions | Medium for well-bounded implementation |
| 06 Polish | High for cuts, performance diagnosis and priorities | Light for defined checks and result summaries |
| 07 Release | High for release risks and recovery trade-offs | Medium for reviewing build evidence |

Role configuration takes precedence over one-off requests. After changing a preset, check what actually loads in a new session. Before reducing reasoning effort, prepare identical acceptance cases and compare defects, rework cycles and usage. Equivalent results across settings cannot be guaranteed in advance.

To keep context manageable, hand off the current task, applicable rules, latest failure evidence and relevant paths. Leave raw meshes, full screenshot collections and historical logs in the workspace. After two consecutive attempts without improvement, gather an observation that distinguishes possible causes before scheduling another change.

### 7.3 Art and modeling workspaces

Consider a separate asset workspace when source files are large, iteration is frequent or reuse across projects is planned. Keep acceptance specifications and provenance for adopted versions in the game project.

1. The art director defines the target camera, scale, style, performance budget, sources and scope of use.
2. The model artist submits one sample with editable source, export, preview and import settings.
3. The lead agent checks silhouette, materials, lighting and interaction readability individually in a test scene using the actual camera view.
4. After the producer accepts the sample, define the batch scope. Retain the source, version, GUID and a fallback sample in the import record.

Obtain separate authorization for uploading external material, spending paid credits and purchasing assets. When a sample falls short, address one observable deviation per round.

### 7.4 Configure and invoke roles

In a project role file, `name` identifies the role for delegation. `description` specifies when to use it, `model_reasoning_effort` sets the effort level and `developer_instructions` defines scope, evidence and prohibited actions. The general template omits the optional `model`. The lead agent selects roles as needed. Explicit settings for a named role take precedence. Other settings follow invocation arguments, project defaults and inheritance rules. When changing only the model for a new role, check its default reasoning effort as well.

| Situation | Default approach |
|---|---|
| Clear goal and existing local check | The lead agent handles it directly |
| Diagnosis, comparison or independent review needed | Assign one relevant specialist to return the location, evidence and risks |
| Two independent tasks without shared writes | Run up to two specialists in parallel. The lead agent integrates and retests |
| Edits to the same scene or prefab | Only the lead agent writes. Others propose changes |
| Model, role or delegation permission unavailable | The lead agent handles feasible work against the same acceptance checklist and reports how it was done |

**How to reduce usage** Remove irrelevant context and repeated exports first, reuse repeatable check scripts, then adjust reasoning effort. Sustained use of a high setting cannot fill gaps in specifications or evidence. For deterministic steps, change the default effort only once comparable records cover identical inputs, acceptance results, defects and rework costs.

### 7.5 Deliveries from a separate asset project

The game project supplies a sample ID, purpose, target camera, units in meters or pixels, budget, positive and negative examples and permitted sources. The asset workspace processes only that sample and approved inputs. Return editable source, exports, lightweight previews, source and license references, key parameters, a change summary and known defects. Use relative paths or controlled asset IDs across projects. Keep raw assets and large meshes out of routine conversations.

The lead agent first checks dimensions, origin, collisions, rig, materials and compatibility in a preview scene, then observes feedback from the actual camera. Integrate into the production scene only after checks pass. Record the GUID, source version, replacement steps and rollback path. For sound effects, check triggers, concurrency, muting and replay so prediction and confirmation do not each play the sound. If the same item fails to improve twice in a row, pause regeneration and identify a comparison that can distinguish the causes.

### 7.6 Optional collaboration with Art Studio

**Choose a workflow per asset.** Make cheap placeholders, experimental effects and one-off UI elements directly in the game. Consider commissioning an independent studio when you need editable source, a specialist platform, multiple revisions or reuse across games. One game can use both workflows. Assign a single maker to each asset. Even without a game order, the studio can organize assets, establish general benchmarks or experiment with tools.

**Project boundaries** Each game owns its design, tasks, repository, imported files and producer brief. Multiple games can share one Art Studio. The studio independently stores source files, production tools, candidates, evidence of rights and usage records. Trace provenance through the project code, order number and asset version. Sharing the studio leaves license scope unchanged. Check the source, permitted use and target platform again for the second game.

| Stage | Question for art production | Evidence sufficient to proceed |
|---|---|---|
| 01 Concept | What must players recognize, and when? | One observable recognition or feedback requirement and a low-cost sketch if needed |
| 02 Systems | How do state changes, factions, interactions and feedback correspond? | Positive and negative examples of states players might confuse and a viable placeholder plan |
| 03 Technical setup | Can the target project reliably read the specified delivery? | Actual camera, dimensions, rendering pipeline, budget, test entry point and rollback point. Verify the project binding if linking is planned |
| 04 Pre-production | Can one sample improve the target behavior? | Compare placeholder and sample from the same view. Record readability, import problems, unit cost and untested items |
| 05 Production | Can batch replacements maintain the benchmark and budget? | Integrate in small batches within the approved quantity. Check existing scenes, references and remaining allowance each time |
| 06 Scope freeze | Which deviations actually affect play or delivery? | Recheck the most visible deviations, memory, loading and presentation on target hardware. Retain a recoverable version |
| 07 Release and support | Can the game be recovered and used legally outside the studio environment? | A clean copy builds or can be restored by documented steps. Dependencies and licenses are complete, with traceable versions and rollback steps |

**Changing tools** Define delivery requirements for one asset before selecting production steps. Studio V1.4 supports machine, game and single-job choices. When replacing one step, hold the source and camera constant and compare a single item first. Check the scope separately for a provider change, additional external transfers or new costs. Preserve the workflow already in progress in the job history. Game integration, licensing and acceptance standards still apply.

**Four decisions for one sample**

1. The game lead sets a testable requirement. The producer defines the investment and stopping point. The studio searches existing versions, explains reuse limits and recommends adapting, rebuilding or deferring the asset.
2. The studio delivers a traceable candidate, selected files, costs and defects. The producer decides whether it merits an in-game test. Passing delivery checks establishes only that this version meets the agreed delivery conditions.
3. The game lead checks rights and delivery contents, then tests in an environment that supports rollback. Record the actual build, import path, GUID, results and gaps in the ledger. Return the integration receipt only after technical verification.
4. The producer uses the actual camera view and player behavior to decide whether to keep, rework or remove the sample. Decide on expansion separately by quantity, cost and validity period. A multiplayer project can complete technical integration without human evidence while leaving conclusions about cooperation open.

**Example** In a two-player game, players need to recognize which chest their teammate can open. Start with two grayboxes to test whether the message gets across. If both players understand the rule but cannot tell the chests apart from the intended view, commission one sample with a distinct silhouette. Hold the camera and level constant and compare occlusion, size and recognition. If players see the chest clearly and still cannot tell who can operate it, revisit the rules and feedback. More modeling detail lacks evidence at this point.

**Reporting to the producer** The art section shows the current order number, last verified result, owner, next step and untested areas. State what is pending when waiting on the studio. When the producer needs to review a sample, provide an access point and time estimate. The studio retains full production logs and source files. Use existing tasks to connect routine exchanges. Reserve D records for commitments across tasks, hard-to-reverse trade-offs and approvals requiring traceability.

See [Volume 2, Chapter 9](Template.md) for setup, cross-project handoffs and disconnection. See [Volume 3, Chapter 5](Reference.md) for tool checks and recovery.

**Further reading** [OpenAI subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

**Close a standalone prop**　Ask the studio to export one version into an empty folder. Check the editable source, textures, runtime files, part contract and two review records with the original production path unavailable. Reopen the source and import the export with automatic texture search disabled. For example, a repaired lever should have a recorded pivot, travel limits and a repeatable return test. Keep the earlier fault and the latest result together.

**Keep acceptance explicit**　A successful file check establishes integrity. Test interaction and materials in the target Unity scene, show the result from the player camera and record the producer's decision separately. A shared component that is still required retains its exact dependency key. Keep the source package in the studio and import only the agreed runtime files.

## 08 How the technical lead participates

On an independent team, the producer can also serve as technical lead. The depth of involvement depends on change risk, rework cost and available time. Prioritize rules, interfaces and verification evidence that affect multiple systems.

### 8.1 Areas of involvement

| Area | Technical lead | Work to delegate |
|---|---|---|
| Core gameplay | Define state transitions, invariants and counterexamples | Component integration, presentation feedback, parameterization and regression tests |
| Architecture | Choose shared-state writers, interfaces and conditions for new dependencies | Investigate current constraints, map migration scope and make local changes |
| Networking | Inspect the full path from input to authoritative decision and reproduce critical discrepancies | Set up multiple clients, exercise combinations of failures and prepare reports |
| Balancing and AI | Choose baselines, metrics, control groups and failure conditions | Run batches of experiments, summarize distributions and replay anomalies |
| Engineering quality | Review high-risk diffs and verify recovery paths | Static checks, routine regression tests and evidence indexing |
| Human experience | Observe players and judge whether the design meets its goal | Record anonymous events, compile alternative explanations and plan retests |

### 8.2 Joint implementation example

Consider the scoring logic in task T3. The technical lead reserves the core decision function. The lead agent prepares tests, connects components and integrates the result. The illustrative estimates below total 60–90 minutes, excluding environment setup.

| Step | Time | Deliverable |
|---|---|---|
| Define expectations | 10 minutes | List normal, resend, cross-round and unauthorized cases as in Section 5.3 |
| Prepare the interface | 10 minutes | Use a compiling stub to demonstrate failed behavior assertions and record reserved paths |
| Implement the decision | 20–30 minutes | Check round and item ID generation, the order of permission checks and when state resets |
| Review integration | 15–25 minutes | Compare request order, latency and post-restart state on both clients. Inspect the final diff |
| Hand off | 5–15 minutes | Record uncommitted files, test reports, untested conditions and how to resume |

List the technical lead's reserved paths explicitly in the task record. The lead agent can work in parallel on tasks independent of those paths. Check actual file differences before integration.

### 8.3 Strategy experiments and evaluating the division of work

Consider waiting between roles in a cooperative game. Establish baselines with two simple behaviors, following a fixed route and opening a door immediately. Then add a strategy that allows role swaps. Fix the map seed and starting conditions. Compare completion rates, longest wait without a decision, number of role swaps and failure scenarios. Save anomalous inputs for reproduction.

If strategies yield identical results, first check whether the metrics can distinguish known differences. Consider learning agents only when simple scripts miss important failure modes. Bot data can highlight unusual scenarios. Assessing whether people enjoy cooperation still requires observing human players.

To assess how work is divided, select two tasks of similar size and risk. Implement one jointly and delegate the other. Apply identical acceptance criteria and record the owner's time, rework cycles, missed defects and difficulty of making independent changes later. Use small samples only to refine the next round of assignments.

## 09 Complete worked examples

All cases in this chapter are fictional teaching scenarios. Their timings and test results provide no verification evidence for a real project. Start with a minimal single-player workflow, then see where a two-player project needs additional records.

### 9.1 A minimal project from the first round to internal archiving

Imagine a short single-player game with two routes. One is shorter but requires waiting for a door. The other is immediately accessible. The goal is to reach the exit within a limited number of steps.

| Point in time | What the producer sees | What is saved |
|---|---|---|
| 01 | Two choices from the same starting point, their costs, requirements and a counterexample. Approval covers only a trial of this route segment | GDD revision G1 |
| Combined 02 and 03 checks | Compare how many steps the door takes to open and confirm the shortcut is not always better. Verify the project entry point and recovery method | GDD examples and Baseline in PROJECT |
| 04 | Prototype P1 supports completion, timeout and restart. Approval covers only one countdown cue | T4 with initial tests and gaps |
| 05 | Build B1 changes only the countdown display. Existing routes remain playable | T5 acceptance and reproduction steps |
| 06 | Build F1 freezes both routes, adds no progression system and passes retests of existing paths | T6 requirements, changes and regression tests |
| 07 | The RC1 archive is recoverable. External release remains unauthorized | release/RC1 |

This example needs just one design, three resumable tasks and one candidate record. No batch replication, cross-system dispute or external operation requires a formal D. For a very small game, several checks on a single delivery can share the relevant T if you preserve the version, attempts and acceptance scope.

### 9.2 Multiplayer prototypes and samples

One player carries a battery while the other operates a gate. They swap roles in the second round. The design goal is for each player to make at least one route choice in response to a teammate's behavior. The first round uses only one room, one battery and one gate. Defer the second map.

**Counterexample** The carrier plans the entire route alone while the gate operator simply waits for instructions. Even if both players finish successfully, check whether each role has enough decisions to make.

**Why add records?** The two-player game *Battery Couriers* uses the standard track because it needs explicit authority and duplicate-delivery rules. First work through waiting steps in X1, then create a systems index and architecture. P1 confirms only the loop with one person controlling both roles. The first V0.5 sample enters pre-production review with observations of human players still missing.

| Item | Example record |
|---|---|
| Task T3 | Score each battery once per round, with matching totals on both clients |
| Version scope | Starting tag `playtest-04`, test build `V0.5` |
| Change scope | Delivery rules and tests. Leave rewards, map and protocol unchanged |
| Ruled-out approach | Rate-limiting the animation affects only the display and cannot eliminate actual double scoring |
| Local verification | Totals of 1, 1, 2 in round 7. In round 8 the score stays at 0 after an old request and reaches 1 after a valid delivery |
| Evidence gaps | One person controlled two processes. A second device, real network and two-player experience remain untested |
| Follow-up | Check reserved files, verify first launch and leaving the room on a second device, and await confirmation of the playtest goal |

### 9.3 Review and follow-up

**D00 confirmed.** Use one room in the first round to keep route differences from interfering with the role experiment. Revisit the second map when both human players can describe a decision they changed because of their teammate after swapping roles.

**D01 pending.** Only one two-player playtest is possible this round. Option A uses an established pair to observe how duties change after a role swap. Option B checks whether first-time partners can independently understand the controls. The experiments need different participants and metrics. Choose the primary goal before finalizing the playtest script.


The archive's `examples/Multiplayer.html` and the accompanying PROJECT, T3, D00 and D01 represent this point in time. Keep teaching materials and temporary data outside the new game repository.

### 9.4 From pre-production to delivery

In the second teaching snapshot, D01 is resolved. P2 records two human players swapping roles and supports the review alongside representative sample S2. D02 authorizes just one more room based on sample V0.5b. T6 records production and rework, regression tests on the old room and the remaining allowance. F1 freezes both rooms. RC1 links the internal archive and review. External release remains unauthorized.

| Checkpoint | Supported by the evidence | What remains unproven or unauthorized |
|---|---|---|
| P1 with split controls | Rules are reproducible and the round can restart | Both human players will enjoy cooperating |
| V0.5 on two clients | Duplicate submissions in one round do not score twice | Real networking and play between strangers both work well |
| S2 representative segment | Current sample cost and observations from the smallest group | Unlimited production |
| D02 expansion approval | One extra layout with a rework threshold | Adding new systems or further maps |
| RC1 internal archive | The archive is recoverable and the review is recorded | Upload or public release |

The second snapshot is in the starter package at `examples/Delivery/Delivery.html`. The same directory contains the current index and source records. Projects using only the GitHub template can follow this section directly without copying the examples.

### 9.5 Review prompt

```text
Perform a read-only review of the current project index, task handoff, actual working tree and latest verification evidence.
Report the version, implemented work, verified work, accepted scope, untested areas and authorization for the next step separately.
List discrepancies between the records and the working tree, developer-reserved paths and the first safe action.
Do not modify files or mark pending proposals as accepted.
```

The division of work, review sequence and investment criteria in this guide are project management recommendations. For software capabilities, commands and configuration scope, refer to the versions your project uses and the technical documentation cited in each chapter.

**Sources** [Project selection, original sources and trade-offs](Research.md) lists pinned versions of reference projects, reusable practices and limits on their use.
