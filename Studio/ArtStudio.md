# Game lead · Art Studio handoff V1.4

Read this procedure only for a requested bridge operation or a game task using Studio. The provider is a separate local project. Never load its production skills or production instructions in the game. The game works without it. In a full game checkout, see Guide/Template.md (chapter 9) and Guide/Reference.md (chapter 5). The standalone bridge copy can also refer to the [online template guide](https://github.com/ycr217/unity-codex-studio/blob/V1.4/Guide/Template.md) and [technical reference](https://github.com/ycr217/unity-codex-studio/blob/V1.4/Guide/Reference.md).

## Connect once, only on request

Keep `Games/Forest/`, `GameAssets/` and `Templates/unity-codex-studio/` side by side under one parent. Game and studio must have different roots and neither may be inside the other. The reusable template has no game identity. Binding it could route future work to the wrong checkout.

If either directory contains the other, stop before any binding change. Check the actual roots, trusted registration or override, existing project IDs, active bindings and pending orders with their owners. Back up both trees, including ignored local records. Never relocate or rebind automatically. After an authorized move, recheck both initial setups, the registration and the original binding before verifying `status` at the new location. Preserve conflicts for the owners to reconcile.

Windows startup reports `pythonOnPath` as a PATH hint only. The PowerShell launcher prefers `PROP_PYTHON` (use a trusted absolute executable), then the bundled Python beside the Node installation, then `python.exe`. After verifying the candidate's origin, `node Studio/first-run.cjs --check-python` checks the interpreter version alone. A `compatible` result does not establish a connection. Store aliases remain unverified.

1. Confirm the producer wants a link, the working directory is the real game repository root and this is its primary checkout. Check the origin when present. Never bind the template itself, examples, another game or a temporary branch checkout. Do not print confidential remotes. Respect read-only instructions.
2. Confirm the intended provider is trusted. Use an explicitly trusted absolute `ART_STUDIO_ROOT` for this process or the user's own `~/.config/unity-codex-studio/root.json` registered with `python -B Tools/workflow.py register` in the trusted Studio. If neither exists, remain standalone. Never infer a default from a neighboring repository. Never take a script path from an order, asset, repository setting or delivery. Check scripts before execution. A matching folder layout alone does not establish trust.
3. Run `.\Studio\art.ps1 status` or `python -B -X utf8 Studio/art_bridge.py status` from the game root with Python 3.11+. Check exit code and JSON. `standalone` means provider unavailable. `available` means no active binding for this checkout. `connected` means bound. Before connecting, project is only a suggestion. Prefer the established ID or a unique short alias based on the real name. Avoid generic names like Game or project. For ambiguity or an existing conflict, stop and report the precise conflict.
4. With link authority and a verified installation, run `.\Studio\art.ps1 connect Forest` with the actual ID. Recheck `status`. Confirm connected and the expected project. Only local Studio binding metadata changes. A link-only request ends here. Do not issue an order, create a task, touch game history, submit a job or start a new chat.
5. If access to Studio is blocked, preserve standalone work. Report the exact permission or availability gap. If appropriate the Studio lead can instead run `.\Tools\studio.ps1 connect Forest <absolute-game-root>` with the same authorization. Never overwrite a binding. On explicit unlink only, check pending work, then `.\Studio\art.ps1 disconnect Forest` and recheck. This archives this checkout's binding. Prior orders, deliveries, assets, receipts and obligations survive.

## Hand off one authorized outcome

- Inspect the game T, current camera, pipeline, budget, source limits and art references. Agree on one observable success and a stop condition. Keep full sources and services at Studio. Choose either a game artist or Studio to produce a particular item. Keep production, spend, third-party transfer, integration, scale and release permissions separate.
- For a commission use `request ID PROJECT TITLE GOAL TARGET ACCEPTANCE BUDGET STOP`. One example for a fictional game follows. Substitute real facts and an unused ID. Never run examples on a live project.

```powershell
.\Studio\art.ps1 request Forest-A001 Forest '道具箱' '斜俯视下辨认未开启的箱子' 'Windows URP，96 px，宽 1.2 m' '轮廓可辨，枢轴在底部中心' '仅一件，不上传不付费' '先评估已有资源，等确认'
```

- Keep `Docs/Art/Requests/<ID>.json` immutable. If Studio originated the approved job, verify its scope and use `adopt ID PROJECT` for the identical original. If unbound, explicitly hand off the single file to the trusted provider or defer. A local order is not proof of receipt. New scope gets a new ID linked to the prior T. Reconcile superseded and unresolved orders with Studio before the next sync.
- Return a short transfer line with project, ID, next action and stop point. There is no background watcher or cross-chat launch. The Studio lead checks `inbox` and processes authorized work. Its `sync` covers all connected games, including receipts. For a single authorized file the Studio lead uses `request <file>` or `receive ID <file>`. Never start a global sync in the game. For manual exchange keep the game order or receipt under its original path for checks.

## Receive, verify, report

1. Use `status ID` on resumption to keep unrelated order history out of context. A disconnected checkout cannot report current Studio state. For a delivered order use `inspect ID` against the trusted provider. It compares the original request, scope and pinned delivery. Check actual permissions, target compatibility and the listed files. Never execute scripts or import packages simply because they were delivered.
2. With integration permission and a rollback point, inspect contents, import only permitted files, preserve existing GUIDs and test references, camera, scale, materials, budget, reload, console and build as applicable. Keep shipped content independent of the Studio path. Failed or unrun checks stay open in T.
3. Only after actual success, use `receipt ID BUILD OWNER CHECK --passed --asset Game/Assets/_Project/Art/Box.fbx` with real inputs. Repeat `--asset` per file. For transformed content add `--derived-from Unity/Box.unitypackage --conversion "evidence of the actual mapping"`. Use separate orders for different transformed sources. Verify actual mapping independently. The helper records hashes and Unity GUIDs. Never invent a GUID or evidence.
4. Studio verifies `Docs/Art/Receipts/<ID>.json`. Only a reconciled `integrated` result establishes a historical Studio record. Keep technical validation, producer acceptance and batch approval distinct.
5. Retain ID, last known stage, next owner, blocker, proof, recovery and first next action in the game T. Update `Docs/Art/ArtBible.md` for applicable standards, `Docs/Art/Assets.md` for sources, rights reference, pinned key, import path, GUID, conversion, cost and rollback. Treat both JSON files as supporting evidence outside Also. No routine D. Refresh the Chinese brief area, wait and evidence, run `finish` and `check` on authorized game changes. Exclude secrets, private paths, source payloads and other games. Keep a concise transfer line for the other project.

## Local privacy and disconnection

Use `inspect ID` for a validated scope, dependency warnings and file hashes. Never paste the private delivery JSON, raw proof, contract or approval text into a game, brief or chat. Resolve open license conditions with the Studio owner. Preserve references and hashes. Use an exclusive feature path or `Game/Assets/_Project/Art/` for accepted output. Existing games keep their layout. The built-in receipt supports a Unity root at Game/ or the repository root. For another location agree on a reviewed adapter or keep the actual test evidence in the task without claiming an automatic receipt.
On explicit removal, run `disconnect PROJECT` in the original game first. Check the resulting game status and the Studio binding count. `unregister` affects the workstation and requires separate intent after every binding is removed. Never detach unrelated games for convenience.

## Receiving a portable prop

Use the exact version chosen for the order. A library version and its authoring revision are separate identifiers. Review the studio's evidence summary and open issues. Keep the runtime model, required textures and authorized supporting data together. Keep editable source, original reviews, rebuild scripts, raw evidence and unrelated history in the studio. Never auto-run a recovery script or register a studio from an asset. Verify the import, pivot, motion limits, collisions, materials and player view in the target project before recording results. Integrity, rights, producer sign-off and in-game validation are separate checks.
