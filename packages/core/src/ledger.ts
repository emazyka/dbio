import type { ISODateTime, LedgerEntry, LedgerEntryType } from "./types.js";

export type CreateLedgerEntryInput = {
  type: LedgerEntryType;
  title: string;
  note: string;
  at?: ISODateTime;
  metadata?: Record<string, unknown>;
};

function createId(): string {
  return crypto.randomUUID();
}

export function createLedgerEntry(input: CreateLedgerEntryInput): LedgerEntry {
  return {
    id: createId(),
    type: input.type,
    title: input.title,
    note: input.note,
    at: input.at ?? new Date().toISOString(),
    metadata: input.metadata
  };
}

export class Ledger {
  readonly #entries: LedgerEntry[] = [];

  list(): LedgerEntry[] {
    return [...this.#entries].sort((a, b) => a.at.localeCompare(b.at));
  }

  append(input: CreateLedgerEntryInput): LedgerEntry {
    const entry = createLedgerEntry(input);
    this.#entries.push(entry);
    return entry;
  }

  load(entries: LedgerEntry[]): void {
    this.#entries.length = 0;
    this.#entries.push(...entries);
  }

  toJSON(): LedgerEntry[] {
    return this.list();
  }
}
