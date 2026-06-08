import type { BodyBudgetRating, DbioSnapshot, LedgerEntryType } from "./types.js";
import { JsonStore } from "./storage/json-store.js";

export type DemoSignalSeed = {
  key: string;
  name: string;
  note?: string;
  category?: string;
  budgetRating?: BodyBudgetRating;
};

export type DemoPredictionErrorSeed = {
  expected: string;
  observed: string;
  insight?: string;
  budgetRating?: BodyBudgetRating;
  signalKeys?: string[];
};

export type DemoLedgerSeed = {
  type: LedgerEntryType;
  title: string;
  note: string;
  at?: string;
  metadata?: Record<string, unknown>;
};

export type DemoSeed = {
  signals: DemoSignalSeed[];
  predictionErrors: DemoPredictionErrorSeed[];
  ledger: DemoLedgerSeed[];
};

export function loadDemoSnapshot(seed: DemoSeed): DbioSnapshot {
  const store = new JsonStore();
  const signalIds = new Map<string, string>();

  for (const signal of seed.signals) {
    const { key, ...input } = signal;
    const created = store.signals.add(input);
    signalIds.set(key, created.id);
  }

  for (const prediction of seed.predictionErrors) {
    const { signalKeys, ...input } = prediction;

    store.predictionErrors.add({
      ...input,
      signalIds: signalKeys?.map((key) => signalIds.get(key) ?? key)
    });
  }

  for (const entry of seed.ledger) {
    store.ledger.append(entry);
  }

  return store.snapshot();
}
