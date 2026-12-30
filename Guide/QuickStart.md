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

**Example folders**　Keep your own layout if it works. Select the folder with AGENTS.md as the primary Codex folder. Once a Unity project exists, point Unity Hub to the actual editor root. Keep the studio outside game repositories and Assets folders.

~~~text
GameDev/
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

Use a new chat for a distinct outcome. Chats may edit the same files. Assign separate paths to parallel work and keep one lead responsible for integration, handoffs and the brief. Record decisions before archiving chats. Check brief/Brief.html for the game and the refreshed Dashboard/Studio.html for the studio.

## Connect when needed

Confirm the trusted studio and the actual game's primary checkout. Ask the agent to register the local studio, bind that one game, verify status and stop. Several games can share a studio. Decide separately on orders, spending, importing into Unity and acceptance.
