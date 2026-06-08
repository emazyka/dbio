# @dbio/shell

Shared Nuxt workspace for DBio domain apps.

Provides voice input, context timeline, ledger UI, store composables, and the extract API. Each app extends this layer and supplies:

- `#dbio/profile` — `DomainProfile` (factors, rating, agent, copy)
- `#dbio/demo-seed` — `DemoSeed` JSON aggregate
- `app/app.config.ts` (per domain app, with `srcDir: app`) — Nuxt UI colors
- `public/assets/` — branded logo assets

## Usage

```ts
// apps/<name>/nuxt.config.ts
export default defineNuxtConfig({
  extends: ["@dbio/shell"],
  alias: {
    "#dbio/profile": "<path-to-domain.profile.ts>",
    "#dbio/demo-seed": "<path-to-demo.seed.ts>"
  }
});
```

See `apps/debio` for the reference app.
