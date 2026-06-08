import { Ledger } from "../ledger.js";
import { PredictionErrorRegistry } from "../prediction-error.js";
import { SignalRegistry } from "../signals.js";
import type { DbioSnapshot } from "../types.js";

export class JsonStore {
  readonly signals = new SignalRegistry();
  readonly predictionErrors = new PredictionErrorRegistry();
  readonly ledger = new Ledger();

  snapshot(): DbioSnapshot {
    return {
      version: 1,
      signals: this.signals.toJSON(),
      predictionErrors: this.predictionErrors.toJSON(),
      ledger: this.ledger.toJSON()
    };
  }

  load(snapshot: DbioSnapshot): void {
    if (snapshot.version !== 1) {
      throw new Error(`Unsupported snapshot version: ${snapshot.version}`);
    }

    this.signals.load(snapshot.signals);
    this.predictionErrors.load(snapshot.predictionErrors);
    this.ledger.load(snapshot.ledger);
  }

  toJSON(): string {
    return JSON.stringify(this.snapshot(), null, 2);
  }

  static parse(json: string): DbioSnapshot {
    return JSON.parse(json) as DbioSnapshot;
  }

  static fromJSON(json: string): JsonStore {
    const store = new JsonStore();
    store.load(JsonStore.parse(json));
    return store;
  }
}
