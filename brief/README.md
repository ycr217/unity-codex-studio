# Producer brief contract

**English** · [简体中文](README.zh-CN.md)

The offline brief opens in English. Choose **简体中文** or open `Brief.html#zh-CN` for Chinese. This switches built-in labels and starter copy. Project prose, evidence, quotes and diagnostic details stay in their recorded language. Use the literal status values below in JSON.

The lead owns this projection. Use the producer’s preferred language for the narrative. Refresh it whenever a decision, build, blocker, observation or accepted scope changes. Never hide an untested path behind a positive summary.

## Input

Edit `brief/brief.json` and preserve unfamiliar fields during migration. Use UTF-8 JSON. Run `node Studio/memory.cjs finish` from the repository root. The command computes and validates both outputs before updating the index. View `brief/Brief.html` locally. No account, server or scheduled task is required.

| Field | Contract |
| --- | --- |
| name, date | Short project title and actual verification date YYYY-MM-DD. 待更新 (pending) only for an untouched project. |
| mode | 待定 (undecided, Stage 1 only), 单人 (solo), 实时联网 (real-time online), 同机多人 (local multiplayer) or 异步多人 (asynchronous multiplayer). |
| summary, goal | One visible change with the main limitation, then the behavior to evaluate. |
| changes | String list of material changes since the prior review, including material decisions. |
| try, next | Actual entry point and repeatable actions, then scope, decision due or next stop. If unavailable, say why. |
| time | null for unknown, [] for no human work, or objects with name, when, min and max in non-negative integer minutes. Count producer time only. |
| wait | Optional external dependency or waiting condition. Do not schedule dates here. |
| areas | One row per active area. area, owner, state, done, next, evidence and gap. Distinguish 受阻 (blocked), 待验收 (awaiting review), 进行中 (in progress), 待开始 (planned) and 已验收 (accepted). Accepted rows need evidence. Preserve open risks. |
| multi | Only for multiplayer. Record minimum, target, people, bots, rounds, need, tech, human and scale as below. |

`stage` and `version` come from PROJECT.md. `reviews` and `workflow` are projections of the stage history, current evidence, active decision chain and required documents. `asks` and `history` come from D records. Never edit these fields to force a pass. During migration, preserve an original snapshot of manual reviews and reconcile them into stage history first. Legacy decisions without source=studio can be displayed but never count as scale authorization. Numeric identifiers must not collide. `sample: true` belongs only to teaching data and is rejected by finish.

## Separate coordination, delivery and sign-off

Use two ordinary area rows for an independent assignment. This fictional example shows a verified start. Replace the date and evidence. The first row tracks the lead's review, the second the actual author. Keep the same area and owner through revisions.

```json
{
  "areas": [
    {
      "area":"02 · Coordination", "owner":"Game lead", "state":"进行中",
      "done":"Scope and review criteria recorded", "next":"Compare the draft with G1 and M1",
      "evidence":"T4 · 02-01 · R1", "gap":"No producer sign-off for stage 02"
    },
    {
      "area":"02-01 · Economy", "owner":"Independent economy author", "state":"进行中",
      "done":"Discussion started, no submission", "next":"Submit Docs/Proposals/Economy-v0.1.md",
      "evidence":"2026-01-12 · T4 / 02-01 · G1 / M1 / R1 · start receipt", "gap":"Draft and review pending"
    }
  ]
}
```

| Verified fact | Update the same row |
|---|---|
| Only a prompt | 待开始. Record the assignment in `done`, “Start receipt pending” in `gap` and no delivery evidence. |
| Start receipt | Use the example above. Match task and lane. A duplicate or late receipt cannot add a row or roll back later evidence. |
| Draft located | 待验收. Name the actual draft, versions and checks in `evidence`. Say “lead review pending” in `done`. |
| Returned, paused or withdrawn | 进行中 for active revisions or 受阻 while stopped. Keep the old evidence, reason, exact differences and next owner. |
| Lead review complete | Record its basis and open choices. Keep stage approval pending until a separate producer decision. Use 已验收 only for explicitly accepted scope with evidence. |

If the lead designs alone, use the lead as author and identify their own checks. If `systems_designer` gives a read-only opinion, label that row “Review”, attribute the analysis and test cases to the reviewer, and assign saving and integration to the lead. A text response supplies no file evidence. Existing rows with a single `owner` still render. After `finish` and `check` compare Current and T with the two source rows and HTML, including gaps. Matching snapshots can still omit an unrelayed receipt.

## Optional Studio work

When a game task actually uses Art Studio, add or refresh its existing 美术 area at handoff. Use the order ID, last verified stage and evidence, who acts next, and the missing in-game check. Put external delay in wait and producer review effort in time. If disconnected, state the last observation and current uncertainty. A local file, a Studio delivery and a game receipt do not by themselves establish producer acceptance. Do not poll on page load or include other games, private source paths or rights documents.

## Example input fragments

```json
{
  "changes": ["Restart clears the previous score."],
  "time": [{"name":"Check results feedback","when":"Once the playable build is ready","min":5,"max":10}],
  "areas": [{
    "area":"Scoring", "owner":"Gameplay engineer", "state":"待验收",
    "done":"Duplicate submissions score once", "next":"Check prompts and audio",
    "evidence":"T3 · V5 · EditMode report", "gap":"Target device untested"
  }]
}
```

The following fragment is for multiplayer only. Count distinct humans in one relevant session, not total attendance. Record separate cohorts in the playtest source. Roles matter even when a headcount matches. The scale observation is the target player count and target environment test. It is separate from producer approval to expand a batch.

```json
{
  "multi":{
    "minimum":2, "target":4, "people":1, "bots":1, "rounds":2,
    "need":"Two people control different roles and swap once.",
    "tech":{"version":"V5","result":"通过","id":"T3","note":"Both local processes agree on the result."},
    "human":{"version":"V5","result":"未测","id":"","note":"Only one human participant."},
    "scale":{"version":"V5","result":"未测","id":"","note":"No four-player device test."}
  }
}
```

Valid observations use 通过 (passed), 失败 (failed), 未测 (untested) or 待复核 (recheck). A pass needs the same version as the current build, an ID and a note. Reset participant counts and review scope when the tested build changes. Recheck actual artifact, role coverage, expiry and budget before acting. The tool cannot validate a quote, infer player enjoyment or authorize publication.
