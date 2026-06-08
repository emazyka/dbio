import { ratePredictionBudget } from "./body-budget.js";
import type { DomainRating } from "./domain-profile.js";
import type { BodyBudgetRating, ISODateTime, PredictionError } from "./types.js";

export type CreatePredictionErrorInput = {
  expected: string;
  observed: string;
  insight?: string;
  budgetRating?: BodyBudgetRating;
  signalIds?: string[];
  createdAt?: ISODateTime;
};

function createId(): string {
  return crypto.randomUUID();
}

export function resolvePredictionBudgetRating(
  prediction: PredictionError,
  rating: DomainRating
): BodyBudgetRating {
  return (
    prediction.budgetRating ??
    ratePredictionBudget(prediction.expected, prediction.observed, rating)
  );
}

export function createPredictionError(
  input: CreatePredictionErrorInput
): PredictionError {
  return {
    id: createId(),
    expected: input.expected,
    observed: input.observed,
    insight: input.insight,
    budgetRating: input.budgetRating,
    signalIds: input.signalIds,
    createdAt: input.createdAt ?? new Date().toISOString()
  };
}

export function describePredictionError(error: PredictionError): string {
  if (error.insight) {
    return error.insight;
  }

  return `Expected ${error.expected}. Observed ${error.observed}.`;
}

export class PredictionErrorRegistry {
  readonly #errors = new Map<string, PredictionError>();

  list(): PredictionError[] {
    return [...this.#errors.values()].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }

  get(id: string): PredictionError | undefined {
    return this.#errors.get(id);
  }

  latest(): PredictionError | undefined {
    return this.list()[0];
  }

  add(input: CreatePredictionErrorInput): PredictionError {
    const error = createPredictionError(input);
    this.#errors.set(error.id, error);
    return error;
  }

  attachInsight(id: string, insight: string): PredictionError {
    const existing = this.#errors.get(id);
    if (!existing) {
      throw new Error(`Prediction error not found: ${id}`);
    }

    const updated = { ...existing, insight };
    this.#errors.set(id, updated);
    return updated;
  }

  load(errors: PredictionError[]): void {
    this.#errors.clear();
    for (const error of errors) {
      this.#errors.set(error.id, error);
    }
  }

  toJSON(): PredictionError[] {
    return this.list();
  }
}
