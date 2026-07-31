# Project: Multi-tenant SaaS API (course lab)

## Commands
- Run tests: `npm run test:unit` (do NOT run the full e2e suite; it needs Docker)
- Lint: `npm run lint`
- Migrations: `npm run migrate:dev` — NEVER edit files in /migrations by hand

## Code style
- Use ES modules (import/export), not CommonJS
- All DB queries go through `withTenant(ctx)` — a raw read of `store.*` that
  omits the tenant filter is a security bug, not a style issue

## Workflow
- IMPORTANT: run `npm run lint` after any series of changes
- Prefer running single test files over the whole suite for performance
- Branch naming: `feat/`, `fix/`, `chore/`

See @README.md for architecture and @package.json for available scripts.
