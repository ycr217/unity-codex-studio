# Security and privacy

**English** · [简体中文](SECURITY.zh-CN.md)

V1.4 is the maintained version. Verify release asset names and SHA-256 checksums when downloading. Review scripts and hooks before trusting them. Configuration describes the workflow. Check execution permissions, external transfers, charges and publication separately in the actual environment.

## Report privately

If GitHub’s Security tab offers **Report a vulnerability**, use that private channel. Otherwise, contact an authorized maintainer privately. If you cannot find a private channel, ask only how to reach a maintainer and wait for a reply. Never disclose details in public issues, pull requests, screenshots or comments.

Include the version, platform, smallest fictional example, reproduction steps, actual result and expected result. Remove user directories, original contracts, tokens, account identifiers and unreleased game information. If credentials leak, revoke or rotate them at the service first, then clean up copies.

## Local data

- Keep new games private by default. You can version `PROJECT.md`, `Docs/` and `brief/`. Use evidence IDs and summaries.
- Treat the studio’s `Config/tools.json`, `Config/workflows.local.json`, `Production/`, `Dashboard/` and asset library as local data. Exclude debug logs, caches, samples and binding files from template releases.
- To report counts externally, run `python -B Tools/art_studio.py summary` in the studio. Review the aggregate before deciding whether to share it. Even totals may reveal business scale.

Keep .studio-local/ and Config/first-run.local.json private. Do not publish diagnostic paths.
