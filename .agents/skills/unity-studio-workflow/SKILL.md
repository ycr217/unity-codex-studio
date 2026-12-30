---
name: unity-studio-workflow
description: Run the Unity game's design, experiments, prototypes, architecture, slice reviews, production, handoffs and release workflow. Use when starting, changing, resuming, reviewing or delivering this project, including Chinese requests about design, progress or acceptance.
---

# Unity studio workflow

Follow the First run section of AGENTS.md for onboarding. Respect read-only requests and existing preferences. Sidebar grouping is always optional. Never create production records just to initialize the workspace.

Work from the repository root. Use Chinese for the producer. Keep technical identifiers literal. Read only what changes the next action. The catalog's stage definitions, not sample games or filenames, define the default record contract.

## 1. Establish the task

1. Respect read-only and no-change instructions. For consultation or brainstorming with no durable outcome, do not create files. For an approved clarification, rejection or reversal, persist only its actual effect without waiting for a reminder.
2. Inspect PROJECT.md, current branch and real working state. If there is no Git history use a dated snapshot. On resume, branch switch or context loss, compare Writing, Active, Pending, Latest with disk, version and last known success. If another writer is active, do not clear their markers or take over their files.
3. Use `node Studio/memory.cjs next` to orient and `node Studio/memory.cjs plan` to see the current gate. Run `node Studio/memory.cjs spec gdd` or the appropriate type for exact headings, exclusions, update rules and limits. Use `spec task` (aliases `spec T` or `spec T1`) and `spec decision` (aliases `spec D` or `spec D01`) for the record contracts. Read only applicable source sections and their amendments. Respect decisions in legacy registers by exact path, heading and original ID. Do not mass-convert old answers.
4. A specialist stops here. Work only on the delegated problem and allowed paths, then return outcome, changed paths, attempted approaches, actual checks with evidence, risks and first next action. The integration lead handles all remaining steps.

## 2. Choose the smallest durable record

- Write outside Assets/. Use UTF-8 Markdown, exact keys, one value per line and ISO dates. Keep narrative concise. A section may state uncertainty, why it matters and what would resolve it. Never fill a gap with fictional observations.
- Direction goes in the one-page GDD. Clarifications go to the owning rule. Derived boundaries go to tests. Trial values go to observations with a revisit condition. Local reversible engineering choices stay in a T or commit.
- Open one T before a resumable deliverable, experiment, repair or independent lane. Check existing IDs across worktrees. Run `node Studio/memory.cjs open T1` with the real ID. Reuse it through retries and record chronological deltas in Timeline. Run `node Studio/memory.cjs ready T1` after specifying goal, owner, scope, dependencies, criteria, working state and recovery. Then verify the actual dependencies and authority. The phase 05 primary T doubles as the batch record. Include unit cost, regression, remaining scope and rollback.
- A D is warranted for cross-task commitments, costly reversals or auditable scope. Use `open D01`. Propose only decisions needed now. Give options, recommendation, cost of waiting, owner and last safe decision point. Resolve the same ID using the actual answer and basis. Append dated events. To replace a settled decision, link Supersedes and mark the old one superseded only after acceptance. Cross-link partial amendments. Keep one effective scale/revoke chain, with quantity, scope, expiry and source. Only an explicit producer statement can grant scope. Spending, upload, store submission and public release are different actions.
- Use `new trial/X1` for a first document and `open trial/X1` for an existing one. The helper never overwrites a source on creation. Register the path and scope in Sources. Opening an optional reference adds it to Also. Remove it from Also only when no longer applicable, retaining the source. For legacy equivalents use existing facts and paths, reconcile the expected headings or document the manual check. Do not duplicate a whole source just to satisfy a script.

## 3. Work by stage

Keep Track minimal by default. One brief can contain the build order, boundaries and the first paper test. A minimal project may combine 02 and 03 with the approved first prototype, moving from 01 to 04 without separate receipts for 02 and 03. The lead still checks the rules and records the real baseline. Do not step over a hold or a failed validation. Switch to standard when shared state, coupled systems, significant rework or another implementer requires it. At switch, reconcile the map, architecture, plan and actual prior scope. Never backfill approvals.

| Stage | Minimal | Standard | Result |
| --- | --- | --- | --- |
| 01 Concept | gdd | gdd | Keep one page with a first minute, Keep, Avoid, out of scope, failure signal and build order. Set Revision. |
| 02 Systems | reuse gdd | map | Trace dependencies, normal and counter paths. Create system/name only for shared or high-risk rules. Test key uncertainty via trial/X1 if needed. |
| 03 Technical setup | PROJECT Baseline | arch | Follow the layout rules in AGENTS.md. Record observed root, editor, package lock, platform, pipeline, entry scene, feature paths, restore point, tests and smoke path. Run `node Studio/layout.cjs Game` with the actual relative Unity root even on the combined path once the project exists. Preserve exceptions and partial results. Never assume setup succeeded. |
| 04 Pre-production | T4 or play/P1 | play/P1 and roadmap | Build a repeatable loop. Check every promise as built, missing, broken or untested. Recommend proceed, pivot, shelve or unassessed. A high-cost pipeline warrants slice/S1 as the Review reference instead. Preserve actual playtest references in Also. |
| 05 Production | T5 | T5 | One visible change per task. Recheck affected rules, the full earlier playable sequence and scope remaining. |
| 06 Polish | T6 or polish/F1 | polish/F1 | Compare Keep to the build. Propose cuts outside Keep, obtain approval before removing scope, freeze features, fix by impact and test the complete path. |
| 07 Release and support | release/RC1 | release/RC1 | Identify immutable artifact, rollback and exit evidence. Distinguish internal delivery, upload, submission, publication and post-delivery smoke tests. |

Do not require a separate vertical slice for every small game. If one was attempted, unresolved failures still block expansion. When replicating a batch, require representative quality and cost evidence, set Scale to the accepted scale D, link its exact build and capped quantity, and retain the receipt for stage 04. The lead checks expiry, remaining quantity and changed assumptions every batch. Revoke invalid scope explicitly. With Scale set to "-" work only on the single specifically authorized outcome. Approval to test does not approve a production run.

Always check triggers. Use system/name for shared rules, multi for multiplayer when technical integration begins, before a slice or production, art for first sample, assets for first retained source, ux for complex input, save before persistence, content/name before repeated production, issues for unresolved cross-task risk, qa/ID for coverage matrices and delivery for platform or service obligations. The examples are typed references. Replace name or ID. Use `spec system` etc. Record every applicable source in Also. The tool detects multiplayer, not hidden dependencies.

At stage 01, describe multiplayer roles in the GDD and report missing human evidence in the brief. Defer the separate multiplayer file until an actual technical dependency arises or stage 04. For multiplayer separate rules, technical consistency, minimum distinct human roles and target scale. With missing participants, run only authorized reversible experiments, document limitations and withhold experience claims and scale. A small sample can reveal a failure, never universal player preference.

### Optional art handoff

Use `Studio/ArtStudio.md` only for an explicit Studio handoff, link operation, or a current T with a Studio order. No Studio or Python is required for ordinary game work. A link operation alone is local setup and needs no game T, D, brief edit or stage transition. Report its verified result and stop. Do not register this template checkout, teaching files or temporary worktrees.

For real work the game lead owns the game T, immutable order, integration and receipt. Before continuing a linked job, reconcile only this game's relevant ID with `status ID`. A disconnected or unreachable provider leaves last known evidence dated, with current Studio state unknown. Retain the active ID and next owner in T. Recheck at handoff. Reflect material changes and untested steps in the art area of the brief. Use `art` and `assets` on their normal triggers. Never add Requests or Receipts to Also or issue a D just to pass a file. Do not run a cross-game sync or edit Studio jobs from the game.

## 4. Integrate and checkpoint

- Use actual project commands and observed tools. Verify the exact Editor target and worktree. Wait for domain reload and inspect errors before testing. Validate in increasing cost order, from boundaries to scene, camera and target artifact. Preserve failed attempts and separate fact from inference. Never assume an installed package, license, online service, editor or running game.
- Reconcile outputs and diffs before a checkpoint, including user changes. Update changed source, Current, Baseline, Sources, T, D and the brief narrative only as needed. Use "-" for empty references. Keep Writing until saved. `finish` validates and saves without accepting work. `check` is read-only. A blocked or unfinished task may be saved. Report failed refreshes and missing proof.
- At review inspect the actual evidence, limits and negative cases. Run `node Studio/memory.cjs assess failed`, `assess concerns`, `assess unassessed` or `assess ready`. The command records the lead's evaluation, bound to current documents. Use ready only if exit criteria were independently checked. Run `node Studio/memory.cjs review`. Exit 2 means incomplete or held. Exit 1 means a data or sync error. Exit 0 still requires human review.
- Append a history line only from an actual scope decision, e.g. `- YYYY-MM-DD | 4 | P1 | limited | actor, source, accepted scope | gaps, next limit and stop`. Supported results are accepted, limited, hold and reopen. An ordinary receipt does not need a D. If evidence is incomplete, preserve the gap, exact authorization and stop point. A failure is not a sign-off.
- On authorized stage or batch transition, save the prior record first. Set the current Stage, Revision, Version and Review, reset Assessment to unassessed, revisit Also, update the summary and run finish. Use "-" for Review in stages 01 through 03. Use the actual Review reference thereafter. Set Basis to Revision for gdd, map, arch and roadmap, otherwise the tested build or experiment ID. Keep immutable evidence for prior builds. Never reuse a build identifier after changing the artifact. On rollback append reopen at the affected stage, revoke affected permissions, and re-evaluate downstream evidence. Do not erase history. When design changes, follow its consumers through rules, architecture, assets, tasks, test expectations and release notes. Mark each as unaffected with reason, needing retest or superseded. Put the impact summary in the existing T before changing dependent files.
- Without Node use the same keys in Studio/catalog.json, track Writing, Active, Pending and Latest manually, keep Assessment unassessed and flag the stale HTML. Report the same concise status in chat. Hooks are optional reminders, never a substitute for a checkpoint.
