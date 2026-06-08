import { JsonStore, loadDemoSnapshot, type DbioSnapshot } from "@dbio/core";
import demoSeed from "#dbio/demo-seed";

function hydrateStore(snapshot: DbioSnapshot): JsonStore {
  const store = new JsonStore();
  store.load(snapshot);
  return store;
}

export function useDbioStore() {
  const snapshot = useState<DbioSnapshot>("dbio-snapshot", () => loadDemoSnapshot(demoSeed));

  const store = computed(() => hydrateStore(snapshot.value));

  const signals = computed(() => store.value.signals.list());
  const predictionErrors = computed(() => store.value.predictionErrors.list());
  const ledger = computed(() => store.value.ledger.list());

  function mutate(mutator: (store: JsonStore) => void) {
    const instance = hydrateStore(snapshot.value);
    mutator(instance);
    snapshot.value = instance.snapshot();
  }

  return {
    signals,
    predictionErrors,
    ledger,
    mutate
  };
}
