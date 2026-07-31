# Branch map

`main` is the CLEAN BASELINE: all tests pass, no course artifacts beyond CLAUDE.md.

| Branch | State | Created by |
|--------|-------|-----------|
| module-01-start | main + a deliberate bug in src/db (tenant filter) — `npm run test:unit` FAILS | committed here |
| module-01-end | bug fixed (== main) | tag |
| module-02..06-start | == main (those modules add artifacts live during recording) | scripts/setup-branches.sh |
| module-07-start | main + Spec Kit initialised (`specify init . --integration claude`) — create while recording 7.2 | you |
| module-08..16-start | cumulative: previous module's end state | you, at the end of each recorded module |

Workflow while recording: finish module N → `git checkout -b module-(N+1)-start` → record.
The `-start` branches therefore snapshot themselves as a natural by-product of recording.
Run `scripts/setup-branches.sh` once to pre-create the == main branches.
