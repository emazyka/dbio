# DBio

DBio is a monorepo for domain applications that share a core reasoning layer: **signals**, **prediction error**, and **ledger**.

Each app applies the same primitives to a different operating context. The first application is **DeBio** — a personal biology debugger.

## Monorepo Layout

```
dbio/
├── apps/
│   ├── launch/      # Launch hub — grid of domain apps (GitHub Pages root)
│   ├── debio/       # DeBio — debug your body budget
│   └── delivery/    # Delivery — debug your delivery budget
├── packages/
│   ├── core/        # @dbio/core — shared primitives
│   └── shell/       # @dbio/shell — shared Nuxt workspace
├── docs/content/    # Isolated documentation (source of truth)
└── .cursor          # → docs/content/cursor
```

## Core Solution

| Layer | Role |
|-------|------|
| **Signals** | User-defined observations, extensible without schema redesign |
| **Prediction error** | Expected state vs observed state |
| **Ledger** | Auditable assumptions, observations, and model updates |

Domain apps add vocabulary, UI, and temperament. They compose `@dbio/core` instead of reimplementing the reasoning layer.

## Apps

### DeBio

**Tagline:** Debug your body budget.

DeBio helps users understand what appeared to consume or replenish biological resources, where expectations differed from observed reality, and which explanations best fit recent observations.

- App: [`apps/debio`](apps/debio) — Nuxt + `@dbio/core`
- Product scope: [`docs/content/debio/product-scope.md`](docs/content/debio/product-scope.md)
- Agent tone: [`docs/content/debio/agent-tone.md`](docs/content/debio/agent-tone.md)

### Delivery

**Tagline:** Debug your delivery budget.

Delivery applies the same signals, prediction error, and ledger model to route capacity, demand spikes, and crew load.

- App: [`apps/delivery`](apps/delivery) — Nuxt + `@dbio/shell` (blue theme)

## Documentation

| File | Purpose |
|------|---------|
| [`docs/content/rules.md`](docs/content/rules.md) | Monorepo and platform rules |
| [`docs/content/tech.md`](docs/content/tech.md) | Stack and architecture |
| [`docs/content/debio/product-scope.md`](docs/content/debio/product-scope.md) | DeBio product definition |
| [`docs/content/debio/agent-tone.md`](docs/content/debio/agent-tone.md) | DeBio insight tone rules |

## Quick Start

```bash
pnpm install
pnpm dev:launch     # http://localhost:3002 — app picker
pnpm dev:debio      # http://localhost:3000
pnpm dev:delivery   # http://localhost:3001
```

## GitHub Pages

Bundle every app for GitHub Pages (two steps in one command):

```bash
pnpm bundle:pages
```

1. **Standalone** — each app builds to `apps/<name>/dist/` with its own base URL
2. **Assemble** — copies into `dist-pages/`:
   - `apps/launch/dist/` → `dist-pages/` (root launchpad)
   - `apps/debio/dist/` → `dist-pages/debio/`
   - `apps/delivery/dist/` → `dist-pages/delivery/`

Launch cards link directly to `./debio/`, `./delivery/`, etc.

CI (`.github/workflows/github-pages-deploy.yaml`) runs the same command and uploads `dist-pages/`.

Default base path is `/dbio/` (project site at `https://<user>.github.io/dbio/`). Override for a user site or different repo name:

```bash
NUXT_APP_BASE_URL=/ pnpm bundle:pages
```

Add new domain apps to `apps/launch/data/apps.json` — the bundle script picks them up automatically.

Stack: Nuxt, TypeScript, Nuxt UI, `@dbio/core`, JSON storage, Pi local agent, Ollama via Pi. See [`docs/content/tech.md`](docs/content/tech.md).
