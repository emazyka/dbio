import type { DemoSeed } from "@dbio/core";
import demoLedger from "./data/demo-ledger.json";
import demoPredictionErrors from "./data/demo-prediction-errors.json";
import demoSignals from "./data/demo-signals.json";

const seed = {
  signals: demoSignals,
  predictionErrors: demoPredictionErrors,
  ledger: demoLedger
} as DemoSeed;

export default seed;
