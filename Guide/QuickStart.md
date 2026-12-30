# Start with Unity × Codex Studio

[简体中文](QuickStart.zh-CN.md) · [Game handbook](Handbook.md)

V1.4 · Choose a game, a separate art studio or both. You can start without organizing the sidebar or selecting a full toolchain.

## Choose where to start

| Goal | Open in Codex | First outcome |
|---|---|---|
| Make a game | The new repository root or a full copy of project from the ZIP | Environment check, one design question and a brief entry point |
| Create art | GameAssets from the separate studio ZIP | Local tools, active routes, verified capabilities and gaps |
| Use both | Open two independent projects | Check each first. Connect them when a game actually needs art |

Choose one or both ZIPs from the [V1.4 release](https://github.com/ycr217/unity-codex-studio/releases/tag/V1.4). You can also [create a private game from the template](https://github.com/ycr217/unity-codex-studio/generate). GitHub's automatic source archives contain the game side only. The studio is a separate attachment.

Extract completely, including hidden files. Review AGENTS.md, .agents, .codex, scripts and hooks before trusting the project. Keep your existing workspaces. Never overwrite a real game or library with an empty starter.

## Optional sidebar layout

**These sections and names are suggestions.** One project and one lead chat are enough to start. Sections organize the sidebar. A local project points to the working folder. A chat focuses on an outcome. The lead can bring in a specialist as needed. Setup leaves your sidebar untouched.

~~~text
Game development             Optional section
  Forest                     One game project
    Producer desk            Long-running lead chat
    Two-player prototype     Add when needed
  Harbor                     Another game, if needed

Art Studio                   Optional section
  GameAssets                 Shared across games
    Studio director          Long-running lead chat
    Forest · Chest sample    One production outcome

Experiments                  Optional section
  Mechanics lab              Only if isolation helps
~~~

**Example folders**　Select the folder with AGENTS.md in Codex. Once a Unity project exists, point Unity Hub to the actual editor root. Keep the game and studio roots distinct. Neither may contain the other. Both `GameAssets/Forest/` and `Games/Forest/GameAssets/` will fail. The original template stays separate.

~~~text
GameDev/
  Templates/unity-codex-studio/
  Games/
    Forest/
      AGENTS.md
      PROJECT.md
      Studio/
      Guide/
      brief/
      Docs/                 Created as needed
      Game/                 Created later in Unity
  GameAssets/
    Config/
    Library/
    Projects/
    Production/
    Staging/
  Experiments/              Optional
~~~

## Copy a starting message

**Game lead**　Work in English. Follow the project first-run instructions, check the environment and save local setup. Leave Unity closed. Ask me one question about a player choice. Wait for my direction before preparing a one-page design and the smallest experiment.

**Studio director**　Initialize this studio. You may test a trusted standard Blender installation in a temporary folder and save local preferences. Preserve existing choices. No installation, paid operation or online service. Report what works and what remains untested, then stop.

**Inspection only**　For a preview, ask “Check the setup read-only. Save nothing, launch no editors and create no assets.” The project agent runs onboarding when handling a request. Opening the folder alone does not launch an installer.

## Understand the outcome

The game automation uses Node.js. If it is unavailable, start the design conversation with the handbook. Git, Python and Unity can wait. If the tool finds multiple roots or no matching editor, confirm the target before implementation. Preserve existing Unity versions. Game setup never binds a studio.

The studio needs Python 3.11+. The agent looks for installed tools. Existing paths take priority. Otherwise it prefers the numerically newest recognized standard Blender installation. An isolated process creates a cube, saves and reopens a source file, exports FBX and imports it again. A clean studio can then use Blender for props. Inventory and file delivery still work without Blender. Complex materials, add-ons and Unity behavior need separate tests.

For a portable or custom installation, give the agent the folder and verify the executable's origin before testing. You can request a specific version. Setup never downloads or upgrades tools, enables paid services, replaces customized routes or changes global preferences. Repeat checks reuse a valid local result.

## Reasoning and daily use

Start with the default effort or Medium. Try High for difficult architecture or debugging. There are presets for 19 game roles and 10 studio roles. Supported effort levels depend on the model and client. Finding files on disk cannot establish that the client loaded every role. No need to open a chat per role.

## Hand a draft back to the lead

The lead records the task, expected draft and exclusive path before the producer opens an independent chat. Check actual permissions. A chat name cannot load or relax a preset. Delegated `systems_designer` and `game_designer` are read-only and return text to the lead. Use the [paired prompts](../Team.md) and [Template Guide, 8.1](Template.md).

At start and before delivery compare the task, decisions, actual source changes, authorization, path and Writing. Preserve existing drafts and other writers' markers. Report conflicts and pause affected writes. After checking the assignment, return this line with the actual date for the producer to relay.

~~~text
T4 / 02-01 · approved G1 / working M1 / prompt R1 · Discussion started, no submission · Expected Docs/Proposals/Economy-v0.1.md
~~~

Until the receipt arrives, show planned and awaiting confirmation. The lead verifies the receipt once and marks the same owner's row in progress. At delivery include the IDs, actual versions, path or text, confirmed facts, proposals, questions, checks and stop in the draft or response. If the details are in the file, forward only this message.

~~~text
Review T4 / 02-01 at Docs/Proposals/Economy-v0.1.md against the accepted baseline and current decisions. List conflicts and decisions for me. Stop at review.
~~~

The lead opens the original, reports missing or stale work, returns conflicts for revision, then integrates reviewed material within scope. Update the task, Current and brief. Producer sign-off is separate. No background chat access.

## Read or refresh a board

| Open locally | Who regenerates it |
|---|---|
| `brief/Brief.html` | Game lead updates records and `brief/brief.json`, runs `node Studio/memory.cjs finish` then `node Studio/memory.cjs check` and compares the index, JSON and page. |
| `Dashboard/Studio.html` | Studio lead refreshes the overview from current studio records using the installed studio's dashboard procedure. |
| `Dashboard/Flow.html` | Studio lead refreshes the workflow page after tool or route changes using the studio's own workflow guide. |

Reloading shows the last HTML saved. A source edit alone cannot update a snapshot. For optional local navigation open [Boards](../Studio/Boards.html) from this checkout. Add trusted files one at a time. Label each game's brief, switch with the list, and use **Reselect file** after moving a page. The studio is optional. Close or reload Boards to forget the list.

When the browser supplies a file handle, Boards checks only the visible selection every three seconds and redraws only changed HTML. In manual mode reselect after saving. V1.4 studio pages show a read-only overview from embedded JSON. Expand rows for details. Use the original trusted page for controls or unsupported formats. Boards runs no selected scripts, server, binding, sync, generation or project writes.

## Connect when needed

On Windows `node Studio/first-run.cjs` reports `pythonOnPath` only as a PATH hint. Check `bridgePython` for the launcher's candidate in priority order, `PROP_PYTHON`, bundled Python, then `python.exe`. After verifying its source, run `node Studio/first-run.cjs --check-python` for an isolated version check. `compatible` requires 3.11+. An alias or failed check stays `unverified`. Neither command checks the studio.

Only for an authorized connection to a trusted studio, run `.\Studio\art.ps1 status` from the real game's primary checkout. Expect `available` before binding. With permission run `.\Studio\art.ps1 connect Forest` using the actual ID, then recheck `status` for `connected`, the expected ID and no new orders. Stop there. Leave the template unbound so future copies have their own identities.

On a directory conflict, stop. Check both roots, the registration and any existing binding and orders. Back up both sides including ignored local data. Move only with approval, then check setup again in each new location and verify registration and status. Never move, replace a binding or issue an order automatically.
