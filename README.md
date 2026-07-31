# claude-code-course-lab

The running codebase for **احترف Claude Code** — a simplified multi-tenant SaaS API.
Zero dependencies: clone, then `npm run test:unit`. Node 20+.

## Layout
```
src/server.js      HTTP entry
src/router.js      request routing
src/middleware/    tenant resolution (x-tenant-id header)
src/routes/        reports endpoints
src/services/      usage aggregation
src/db/            in-memory store + withTenant(ctx)  ← the security core
migrations/        real SQL (managed; never hand-edit)
tests/unit/        node:test suite
fixtures/          failure-demo assets (see FAILURE-DEMOS.md)
```

## The one rule
Every query goes through `withTenant(ctx)`. A raw read of `store.*` that skips
the tenant filter is a **security bug**. Module 9 of the course makes this rule
structurally unbreakable with a PreToolUse hook.

## Course branches
`module-01-start` … `module-16-start` — see BRANCHES.md. Joining mid-course:
`git checkout module-0N-start` and follow along.

## Try it
```bash
npm start
curl -H 'x-tenant-id: t-acme' localhost:3000/api/v1/reports
curl -H 'x-tenant-id: t-acme' localhost:3000/api/v1/usage
```
