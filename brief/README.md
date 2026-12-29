# Producer brief contract

The lead owns this projection. Write the human narrative in Chinese by default. Refresh it whenever a decision, build, blocker, observation or accepted scope changes. Never hide an untested path behind a positive summary.

## Input

Edit `brief/brief.json` and preserve unfamiliar fields during migration. Use UTF-8 JSON. Run `node Studio/memory.cjs finish` from the repository root. The command computes and validates both outputs before updating the index. View `brief/Brief.html` locally. No account, server or scheduled task is required.

| Field | Contract |
| --- | --- |
| name, date | Short project title and actual verification date YYYY-MM-DD. 待更新 only for an untouched project. |
| mode | 待定 in stage 1 only, 单人, 实时联网, 同机多人 or 异步多人. |
| summary, goal | One visible change with the main limitation, then the behavior to evaluate. |
| changes | String list of material changes since the prior review, including material decisions. |
| try, next | Actual entry point and repeatable actions, then scope, decision due or next stop. If unavailable, say why. |
| time | null for unknown, [] for no human work, or objects with name, when, min and max in non-negative integer minutes. Count producer time only. |
| wait | Optional external dependency or waiting condition. Do not schedule dates here. |
| areas | One row per active area. area, owner, state, done, next, evidence and gap. Distinguish 受阻, 待验收, 进行中, 待开始 and 已验收. Accepted rows need evidence. Preserve open risks. |
| multi | Only for multiplayer. Record minimum, target, people, bots, rounds, need, tech, human and scale as below. |

`stage` and `version` come from PROJECT.md. `reviews` and `workflow` are projections of the stage history, current evidence, active decision chain and required documents. `asks` and `history` come from D records. Never edit these fields to force a pass. During migration, preserve an original snapshot of manual reviews and reconcile them into stage history first. Legacy decisions without source=studio can be displayed but never count as scale authorization. Numeric identifiers must not collide. `sample: true` belongs only to teaching data and is rejected by finish.

## Optional Studio work

When a game task actually uses Art Studio, add or refresh its existing 美术 area at handoff. Use the order ID, last verified stage and evidence, who acts next, and the missing in-game check. Put external delay in wait and producer review effort in time. If disconnected, state the last observation and current uncertainty. A local file, a Studio delivery and a game receipt do not by themselves establish producer acceptance. Do not poll on page load or include other games, private source paths or rights documents.

## Example input fragments

```json
{
  "changes": ["重开后上一局的计分已清除。"],
  "time": [{"name":"检查结算反馈","when":"可玩包就绪后","min":5,"max":10}],
  "areas": [{
    "area":"计分", "owner":"玩法程序", "state":"待验收",
    "done":"重复提交只计一次", "next":"核对提示与音效",
    "evidence":"T3 · V5 · EditMode 报告", "gap":"目标机未测"
  }]
}
```

The following fragment is for multiplayer only. Count distinct humans in one relevant session, not total attendance. Record separate cohorts in the playtest source. Roles matter even when a headcount matches. The scale observation is the target player count and target environment test. It is separate from producer approval to expand a batch.

```json
{
  "multi":{
    "minimum":2, "target":4, "people":1, "bots":1, "rounds":2,
    "need":"两名真人分别控制不同角色并交换一次。",
    "tech":{"version":"V5","result":"通过","id":"T3","note":"本机双进程结算读数一致。"},
    "human":{"version":"V5","result":"未测","id":"","note":"只有一名真人。"},
    "scale":{"version":"V5","result":"未测","id":"","note":"未做四人实机。"}
  }
}
```

Valid observations use 通过, 失败, 未测 or 待复核. A pass needs the same version as the current build, an ID and a note. Reset participant counts and review scope when the tested build changes. Recheck actual artifact, role coverage, expiry and budget before acting. The tool cannot validate a quote, infer player enjoyment or authorize publication.
