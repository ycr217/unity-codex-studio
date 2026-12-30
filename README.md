# Unity × Codex Studio

**English** · [简体中文](README.zh-CN.md)

**[Start here · First run](Guide/QuickStart.md)**　Sidebar sections are optional. Open the game root in Codex and ask “Initialize this project locally and help me design one player choice.” Setup preserves existing projects and preferences and installs nothing.

[Use this template](https://github.com/ycr217/unity-codex-studio/generate) · [Download V1.4](https://github.com/ycr217/unity-codex-studio/releases/tag/V1.4) · [Template Guide](Guide/Template.md) · [Handbook](Guide/Handbook.md)

A Unity game development template for solo developers and small teams working with Codex. Start with one player decision, turn it into a playable prototype, and review the results in a local producer brief. Each game has its own repository. Several games can share one optional local Art Studio, which also works independently.

## Quick start

| Goal | First step | What to check |
|---|---|---|
| Make a game | Create a repository from this template. Private is recommended. For the offline kit, open `project/`. Start Codex in the directory containing `AGENTS.md` and use the prompt below. | Review the one-page design and experiment scope. Open `brief/Brief.html` for the initial brief. The Unity project comes later. |
| Make art | Download the standalone Art Studio from the [V1.4 release](https://github.com/ycr217/unity-codex-studio/releases/tag/V1.4). With Python 3.11+, run `python -B Tools/art_studio.py doctor` in `GameAssets/`. | Check local tool availability. An empty library is valid. Generation services can stay disabled. |
| Connect both | Register a trusted studio, then explicitly connect each new game as described below. | Run `python -B Studio/art_bridge.py status` in the game. Look for `connected` and the intended project ID. Connecting sends no orders or uploads. |

Run `node Studio/memory.cjs check` and `node Studio/memory.cjs next` from the game root for read-only checks. GitHub’s source archive contains the game template. The separate game ZIP also includes examples. Supply your own assets, models and editor. The game ZIP includes both handbook languages. The studio ZIP includes English and Simplified Chinese operating guides.

The [MIT license](LICENSE) covers the original template material. Private and commercial use are permitted. Keep the applicable copyright and license notices when distributing it. See [third-party notices](THIRD_PARTY_NOTICES.md) and [security reporting](SECURITY.md).

## Find your guide

Start with the **[Template Guide](Guide/Template.md)**. Agree on scope in the main Codex conversation and inspect results locally in `brief/Brief.html`. Add architecture, a roadmap and specialist roles as systems grow more complex.

| Volume | What it covers |
|---|---|
| [1 · Development Methodology](Guide/Methodology.md) | Design, multiplayer validation, technical decisions, production, delivery, code quality, Git, art responsibilities and worked examples |
| [2 · Template Guide](Guide/Template.md) | Setup, responsibilities across seven stages, the brief, template file inventory, 21 record types and two optional art records |
| [3 · Technical Reference](Guide/Reference.md) | Rules, commands, reviews, fields for all 23 record types, the art bridge and troubleshooting |

[Handbook](Guide/Handbook.md) · [Research and design decisions](Guide/Research.md) · [Team roles](Team.md) · [Brief maintenance](brief/README.md)

## Create a game

1. Select **Use this template → Create a new repository**. Name the game, check its visibility and clone the new repository. Work in that clone.
2. Open Codex at the repository root. Review project rules and scripts before trusting local configuration or hooks. Use a maintained Node.js LTS release. The tools use built-in modules and require no package installation.
3. Send the prompt below. Open `brief/Brief.html` locally to review results. Start at `Guide/Handbook.html` for offline reading. In `Guide/Template.html` you can jump between stages, search filenames and copy prompts.
4. Once the direction is clear, create the Unity project in `Game/`. Open that folder in Unity Hub. Keep Codex and Git at the repository root. For an existing project, use its actual path. Choose the engine version, render pipeline, platform and networking approach for your game.

```text
Read AGENTS.md, PROJECT.md and the applicable project skill at the repository root.
Please work in English. Discuss design only for this round. Start with one concrete
player choice and focus on one key question at a time.
Prepare a one-page design, a counterexample and the smallest experiment that could
test the idea. Have the lead agent maintain the handoff and producer brief.
Wait for the producer to confirm the experiment scope before implementing it.
```

### First implementation

At Stage 03 or before the first authorized prototype, the lead agent confirms the root and records it under Baseline in `PROJECT.md`. New projects keep owned content in `Game/Assets/_Project/`. Group feature code and dedicated assets under `Runtime/Features/<Feature>/`. Keep third-party assets and editor tools separate. Preserve existing layouts. Once the project exists, run `node Studio/layout.cjs Game` to check folders, Git exclusions and tracking. See [Template Guide, chapter 7](Guide/Template.md).

## Connect Art Studio if needed

**Game only.** Skip this section. Startup, design, the brief and routine checks work without Python or an art library. Create assets in the game or import licensed content.

**First studio setup.** Download Art Studio separately from the [V1.4 release](https://github.com/ycr217/unity-codex-studio/releases/tag/V1.4). Extract it fully outside the game. Open `GameAssets/` in Codex, verify its source and run `python -B Tools/workflow.py register` once per machine. Recheck after moving it. Standalone use requires no registration.

**Choose tools.** Open the studio’s `Dashboard/Flow.html` to change one order, a game or machine defaults. Hunyuan3D, Tripo and Blender MCP start disabled in the general package. File handoff alone is supported. See the studio’s `Guide/Workflow.html`.

**Connect an existing studio.** Keep `Games/Forest/`, `GameAssets/` and `Templates/unity-codex-studio/` separate. Game and studio roots must differ and neither may contain the other. Leave the template unbound. For authorized checks on Windows use `.\Studio\art.ps1 status`. See [Quick start](Guide/QuickStart.md) for interpreter checks and relocation. Send this once from the root of each new game clone.

```text
Connect this game to the local Art Studio. Verify the game directory, project ID
and studio first, then bind the game and report its status.
Connect only. Do not place orders, produce assets or import anything.
Preserve existing records if there is a binding conflict.
```

For a temporary location, set `ART_STUDIO_ROOT` in the local session. The bridge requires Python 3.11+ and a compatible local Art Studio V1.4. The studio stores the binding locally. No machine paths need to be committed to the game. The template excludes the studio itself, generation skills, assets and credentials.

**Commission work.** The game lead prepares a request. The studio session receives, evaluates, produces and delivers within the authorization given. The game issues a receipt only after reviewing the result in the game. There is no background watcher or automatic cross-session action. To use the studio alone, open its project directly. See [Template Guide, chapter 9](Guide/Template.md) and [Technical Reference, chapter 5](Guide/Reference.md).

## Daily work

| Entry point | Purpose |
|---|---|
| `AGENTS.md` | Standing rules, ownership, verification and stopping conditions |
| `PROJECT.md` | Current stage, scope, version, evidence and sign-off history |
| `brief/Brief.html` | Results, risks, open decisions, personal effort, playtest entry and progress by area |
| `Studio/Boards.html` | Optional offline viewer for selected game briefs, studio overviews and workflow snapshots. See [Quick start](Guide/QuickStart.md) for refresh and file selection. |
| [Team.md](Team.md) | Independent author and read-only reviewer prompts, start receipt and return to the lead |
| `.agents/skills/unity-studio-workflow/SKILL.md` | How the lead resumes work, selects records, updates, verifies and delivers |
| `.codex/agents/` | 19 optional specialists. The main session uses the client’s settings. |
| `Studio/catalog.json` | Stages, document formats, required fields and exclusions |
| `Studio/ArtStudio.md` | Optional procedure for bridge operations and linked orders |
| `Docs/` | Created as real needs arise |

**Minimal track.** Move from concept through systems and technical checks to a playable prototype, then produce one item at a time, polish, prepare a release candidate and maintain the game. Stages 02 and 03 can join the first prototype. Before scaling up, review a representative sample, cost and permission.

**Standard track.** For interdependent systems or team handoffs, select `Track: standard` in `PROJECT.md`. Use current evidence to add a system index, architecture, roadmap and polish checklist. Carry unresolved prototype failures forward.

## Local checks

Run these at the repository root. The lead maintains routine records. You can run read-only checks independently.

```bash
node Studio/memory.cjs check
node Studio/memory.cjs next
node Studio/memory.cjs plan
node Studio/memory.cjs spec gdd
node --test Studio/workflow.test.cjs Studio/first-run.test.cjs Studio/handoff.test.cjs Studio/boards.test.cjs
```

Use `node Studio/memory.cjs finish` to save and synchronize state. Exit code 2 from `review` indicates outstanding gaps, as expected in an empty project. Unity requires separate verification. The template never advances stages, commits or publishes automatically.

## Compatibility and upgrades

- Roles specify reasoning effort without pinning a model. Availability depends on the client and account. Adjust the project configuration to supported capabilities or let the lead work through the feasible items on the role checklist. Presets grant no extra permissions.
- Hooks are optional. Inspect `.codex/hooks.json` and `Studio/` before enabling them. They run only in supported, trusted clients. Abrupt exits, unregistered changes and read-only sessions may leave gaps.
- Review participant privacy, external asset licenses and builds. Back up the ignored root folders `ArtSource/`, `Artifacts/` and `.local/` separately under controlled access. The template uses no Git LFS. Confirm remote support and quotas before adding large-file versioning.
- Merge upgrades by reviewing differences. Preserve original materials and sign-offs. Map actual results to the revised stages. Prototype and slice now share Stage 04, batch production is Stage 05 and polish is Stage 06. Check Version and Criteria on each T. Move past brief conclusions into Stage history before the first sync, and run it on a copy.

This project defines its own conventions. See the [research notes](Guide/Research.md) for upstream projects and platform sources.

## Portable assets in V1.4

A standalone studio prop can keep its editable source, runtime models, textures, part definitions, art and technical reviews and repair evidence in one version. The studio lead verifies local references and file hashes before archiving. Review remaining risks on the overview page and decide separately when to test in Unity. Assemblies with real external dependencies keep the regular workflow.

[Handoff guide](Guide/Template.md) · [Verification and recovery](Guide/Reference.md) · [Download the standalone studio](https://github.com/ycr217/unity-codex-studio/releases/download/V1.4/Art-Studio-V1.4.zip)

### V1.4 migration

Preserve game decisions, acceptance records, engine layout and asset GUIDs. If connecting a studio, validate orders and receipts on a copy first. The studio rejects workflows with missing dependencies. Disconnect bound games individually before removing machine-wide studio registration. Keep the dashboard private.

Before updating the studio, back up the existing folder. Compare tools, project skills and manuals on a copy. Preserve machine settings, assets, projects, work in progress, jobs and bindings. The tools still read older manifests. Existing assets stay unchanged until deliberately revised.
