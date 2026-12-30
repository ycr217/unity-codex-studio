# Unity × Codex Handbook

**English** · [简体中文](Handbook.zh-CN.md) · V1.4 · [Project home](../README.md)

Start with the [Template Guide](Template.md) if you are new to the template. For daily reviews, open `brief/Brief.html` locally. The lead agent maintains handoffs so the producer can review the game without reading tool source code or filling in forms.

**Reading order.** A private repository is recommended for a new game. Start at volume 2, section 1.1 for game development alone. Before implementation, read volume 1, section 5.6 and volume 2, section 7.1. For directory or commit problems, volume 3, section 4.4 provides reproducible checks and remedies. Art Studio is an optional, separate download.

**V1.4 scope.** The template includes an MIT license, third-party notices and a private reporting procedure. Verify licenses for assets and external tools separately. Upgrade by comparing changes and preserving the existing project, assets and acceptance records.

**Portable props in V1.4**　Keep editable files, runtime outputs, textures, part definitions, reviews and repair evidence together in one studio version. Start with volume 2, chapter 9 for the handoff and volume 3, chapter 5 for verification. The game template and the optional studio have separate downloads. The game ZIP includes both handbook languages.

**[V1.4 quick start](QuickStart.md)**　Start here. Open the primary game folder and ask the lead to check local readiness. Missing editors do not block design. Sidebars and folder examples are optional.

## 01 What each volume covers

| Volume | Questions | When to use it |
|---|---|---|
| [1 · Development Methodology](Methodology.md) | How can you test a game idea, decide how much to invest, divide the work and accept results? | Read chapters 1–4 before starting. Consult code quality, Git and asset management during implementation. The final chapter has solo and multiplayer examples. |
| [2 · Template Guide](Template.md) | What does each file do? What do the producer and agents handle at each stage? | Start with chapters 1–2. Use chapter 3 for reviews, 4 for the brief, 5–7 for files, 8 for recovery and 9 for Art Studio. |
| [3 · Technical Reference](Reference.md) | How do you configure the project, run checks, interpret fields and troubleshoot? | Search when changing rules, checking acceptance evidence, customizing or upgrading. |

## 02 Your first session

1. Create a separate repository from the template or copy everything inside `project/` from the starter kit. Open the directory containing `AGENTS.md` and `PROJECT.md` in Codex.
2. Copy the first-session prompt from volume 2, section 1.3. Review a one-page design and the smallest useful experiment before deciding what to implement.
3. Open `brief/Brief.html` locally. Select a stage to see expected outcomes. Expand an area to inspect evidence, untested cases and next steps. Send your decision, version and scope to the lead agent.

## 03 Choose an art workflow

| Need | Start here | Read next |
|---|---|---|
| Develop the game alone or defer the art decision | [Create a game from the GitHub template](https://github.com/ycr217/unity-codex-studio/generate) and start designing | Volume 2, section 1.3 |
| Use an existing studio | Register a trusted studio, bind the new game once in its session and use order IDs for handoffs | Volume 2, section 1.5 and chapter 9 |
| Choose a maker or decide whether to scale up | Agree on one sample, its camera, budget and failure criteria | Volume 1, section 7.6 |
| Check the environment, records or errors | Inspect local connection status and address the actual cause | Volume 3, chapter 5 |
| Maintain only an asset library | Open the local GameAssets project independently. No game repository is needed | The studio’s own manual |

The game template includes only the game side of the bridge. Each new game can use the existing studio without reinstalling it, copying the library or setting global skills.

**Reading formats.** Read Markdown on GitHub. Open `Guide/Handbook.html` offline to search, navigate and print the three volumes. The starter archive also includes two fictional project snapshots. The former single-volume address now opens this overview.

**Appendices** · [Research and design decisions](Research.md) · [Team roles](../Team.md) · [Brief maintenance](../brief/README.md)
