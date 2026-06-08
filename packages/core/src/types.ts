import type { BodyBudgetRating } from "./body-budget.js";

export type ISODateTime = string;

export type { BodyBudgetRating };

export type LedgerEntryType =
  | "expectation"
  | "observation"
  | "assumption"
  | "model-update";

export interface Signal {
  id: string;
  name: string;
  note?: string;
  category?: string;
  budgetRating?: BodyBudgetRating;
  observedAt?: ISODateTime;
  metadata?: Record<string, unknown>;
}

export interface PredictionError {
  id: string;
  expected: string;
  observed: string;
  insight?: string;
  budgetRating?: BodyBudgetRating;
  signalIds?: string[];
  createdAt: ISODateTime;
}

export interface LedgerEntry {
  id: string;
  type: LedgerEntryType;
  title: string;
  note: string;
  at: ISODateTime;
  metadata?: Record<string, unknown>;
}

export interface DbioSnapshot {
  version: 1;
  signals: Signal[];
  predictionErrors: PredictionError[];
  ledger: LedgerEntry[];
}
