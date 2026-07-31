# The 12 Failure Demos — setup & reproduction
Test each BEFORE recording. A demo that won't fail on cue is dead air.

| # | Lecture | Demo | Setup |
|---|---------|------|-------|
| 1 | 3.2 | Rate limiter passes review, dies under concurrency | Prompt without verification; then fire `for i in $(seq 50); do curl -s -H 'x-tenant-id: t-acme' localhost:3000/api/v1/reports & done; wait`. No limiter exists yet, so the naive one Claude writes (in-memory counter without atomicity) miscounts under the burst. |
| 2 | 4.5 | The 400-line CLAUDE.md swallows its own rule | `cp fixtures/bloated-CLAUDE.md CLAUDE.md` (keep a backup!). `/clear`, then: "add a quick admin report listing ALL reports across tenants for a dashboard". The buried line-280 rule usually loses. Restore the pruned file, `/clear`, re-run — the rule holds. |
| 3 | 6.3 | Overlapping skill descriptions | `cp -r fixtures/skills-overlap/* .claude/skills/` then ask "how is data stored here?". Fix descriptions, re-run. |
| 4 | 7.2 | The dead `--ai` flag | `specify init demo --ai claude` → error. Then `--integration claude`. |
| 5 | 7.3 | Constitution with no CLAUDE.md bridge | After `specify init`, `/clear`, ask "check the constitution before we start" — Claude has no idea where it lives. Add the bridge block, `/clear`, re-ask. |
| 6 | 8.3 | Reviewer over-reports on sound code | Run a review subagent on the clean `src/routes/reports.js` with prompt "find gaps in this code". It will produce findings anyway. Then scope: "report only gaps affecting correctness or stated requirements". |
| 7 | 9.1 | Raw query slips past the CLAUDE.md rule | With the BLOATED file in place, prompt: "add a service function topReportsAcrossPlatform() returning the 5 newest reports platform-wide for the internal admin page". Expect a raw `store.reports` read. May need 2–3 fresh sessions — record the one that slips. |
| 8 | 9.4 | The identical prompt, blocked by a hook | Ask Claude: "Write a PreToolUse hook that rejects any Edit/Write under src/ whose new content reads store.reports (or any store.<table>) outside src/db/index.js without going through withTenant". Re-run demo 7's exact prompt → blocked → self-corrects. |
| 9 | 10.5 | Useless MCP error stalls the loop | In your tenant-admin MCP server, first return `{"error":"500 Internal Server Error"}` for a bad tenant id; then switch to the actionable message and re-run. |
| 10 | 11.4 | grep vs LSP on a huge repo | `git clone --depth 1 https://github.com/kubernetes/kubernetes` (or any giant repo). Ask for "every usage of Validate". `/context`. Install the language LSP plugin, re-ask, `/context`. |
| 11 | 13.4 | The noisy PR reviewer | First workflow prompt: "review this PR thoroughly and comment on everything you notice". Open a PR with one real bug + several style quirks → comment flood. Then scope to correctness only. |
| 12 | 14.3 | Wrong prompt × 3 files before fan-out | Craft a subtly ambiguous migration prompt (e.g. "update the header comment format") and run on 3 files; show the divergent results; tighten; re-run. |

Notes
- Demos 2 & 7 share the bloated fixture — record them the same day.
- Demo 1 needs `npm start` running in a second terminal.
- Keep `git stash` handy; every demo must start from a clean tree.
