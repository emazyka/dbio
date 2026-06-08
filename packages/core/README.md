# @dbio/core

Shared primitives for all DBio domain applications.

## Layers

| Layer | Module | Responsibility |
|-------|--------|----------------|
| **Signals** | `SignalRegistry` | User-defined observations, extensible via `metadata` |
| **Prediction error** | `PredictionErrorRegistry` | Expected vs observed state |
| **Ledger** | `Ledger` | Auditable assumptions, observations, and model updates |
| **Storage** | `JsonStore` | JSON snapshot load/save for all three layers |
| **Domain** | `DomainProfile` | Per-app factors, rating keywords, agent rules, copy |
| **Demo seed** | `loadDemoSnapshot` | Hydrate `JsonStore` from JSON seed files |
| **Models** | `ModelProvider` | Provider-neutral insight generation interface |

## Usage

```ts
import {
  JsonStore,
  extractSignalFromTranscript,
  loadDemoSnapshot,
  type DomainProfile
} from "@dbio/core";

const profile: DomainProfile = { /* factors, rating, agent, copy */ };
const snapshot = loadDemoSnapshot({ signals: [], predictionErrors: [], ledger: [] });

const extracted = extractSignalFromTranscript("Morning light restored circadian signaling.", profile);
```

Domain apps extend `@dbio/shell` and supply a `DomainProfile` plus demo JSON. See `apps/debio`.

See `docs/content/rules.md` and `docs/content/tech.md`.
