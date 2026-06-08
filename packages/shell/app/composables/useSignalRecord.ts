import { signalFactorLabel, type ExtractedSignal } from "@dbio/core";
import profile from "#dbio/profile";

export function useSignalRecord() {
  const { mutate } = useDbioStore();
  const toast = useToast();

  function record(extracted: ExtractedSignal) {
    mutate((store) => {
      store.signals.add({
        name: extracted.title,
        note: extracted.description,
        category: extracted.factor,
        budgetRating: extracted.budgetRating
      });
      store.ledger.append({
        type: "observation",
        title: "Signal recorded",
        note: `${extracted.title} — ${extracted.description}`,
        metadata: {
          involved: [
            { name: "You", role: "Observation" },
            {
              name: profile.agent.name,
              role: "Voice agent",
              icon: "i-lucide-audio-lines"
            },
            {
              name: extracted.title,
              role: signalFactorLabel(profile, extracted.factor),
              icon: "i-lucide-circle-dot"
            }
          ]
        }
      });
    });

    toast.add({
      title: extracted.title,
      description: extracted.description,
      color: "primary"
    });
  }

  return { record };
}
