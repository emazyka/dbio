import { rateSignalBudget } from "./body-budget.js";
import type { DomainRating } from "./domain-profile.js";
import type { BodyBudgetRating, ISODateTime, Signal } from "./types.js";

export type CreateSignalInput = {
  name: string;
  note?: string;
  category?: string;
  budgetRating?: BodyBudgetRating;
  observedAt?: ISODateTime;
  metadata?: Record<string, unknown>;
};

function createId(): string {
  return crypto.randomUUID();
}

export function resolveSignalBudgetRating(
  signal: Signal,
  rating: DomainRating
): BodyBudgetRating {
  return (
    signal.budgetRating ??
    rateSignalBudget(`${signal.name} ${signal.note ?? ""}`, rating)
  );
}

export function createSignal(input: CreateSignalInput): Signal {
  return {
    id: createId(),
    name: input.name,
    note: input.note,
    category: input.category,
    budgetRating: input.budgetRating,
    observedAt: input.observedAt ?? new Date().toISOString(),
    metadata: input.metadata
  };
}

export class SignalRegistry {
  readonly #signals = new Map<string, Signal>();

  list(): Signal[] {
    return [...this.#signals.values()].sort((a, b) =>
      (b.observedAt ?? "").localeCompare(a.observedAt ?? "")
    );
  }

  get(id: string): Signal | undefined {
    return this.#signals.get(id);
  }

  add(input: CreateSignalInput): Signal {
    const signal = createSignal(input);
    this.#signals.set(signal.id, signal);
    return signal;
  }

  update(id: string, patch: Partial<Omit<Signal, "id">>): Signal {
    const existing = this.#signals.get(id);
    if (!existing) {
      throw new Error(`Signal not found: ${id}`);
    }

    const updated: Signal = { ...existing, ...patch, id };
    this.#signals.set(id, updated);
    return updated;
  }

  remove(id: string): boolean {
    return this.#signals.delete(id);
  }

  load(signals: Signal[]): void {
    this.#signals.clear();
    for (const signal of signals) {
      this.#signals.set(signal.id, signal);
    }
  }

  toJSON(): Signal[] {
    return this.list();
  }
}
