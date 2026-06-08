# Delivery

**Debug your delivery budget.**

Thin Nuxt app on `@dbio/shell` + `@dbio/core`. Domain-specific content lives here; the workspace UI lives in the shell package.

## Run

```bash
# from repo root
pnpm dev:delivery

# or from this directory
pnpm dev
```

Open http://localhost:3001

## What lives here

| Path | Purpose |
|------|---------|
| `domain.profile.ts` | Factors, rating keywords, agent tone, UI copy |
| `demo.seed.ts` | Aggregates `data/*.json` demo seed |
| `data/` | Demo signals, prediction errors, ledger JSON |
| `app/app.config.ts` | Nuxt UI theme colors (blue) |
