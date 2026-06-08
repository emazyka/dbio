import type { DomainProfile } from "@dbio/core";

const productRules = `DeBio tracks explanations, not metrics.
Signals describe what appeared to consume or replenish biological resources.
Use mechanistic, systems-debugger language. Remain calm and hopeful.`;

const toneRules = `Always:
- use past tense
- use mechanistic language
- remain calm and hopeful
- acknowledge uncertainty without sounding weak

Avoid:
- fear language, guilt, catastrophizing, diagnosis, medical certainty
- "you should", "you failed", "this will happen"
- weak phrasing: correlated with, coincided with, associated with, maybe, perhaps

Prefer verbs:
- strengthened, weakened, stabilized, amplified, constrained, restored
- increased, reduced, consumed, replenished`;

const profile = {
  id: "debio",
  factors: [
    {
      id: "body",
      label: "Body",
      fallbackTitle: "Body signal",
      keywords: [
        "sleep",
        "hydration",
        "digestion",
        "constipation",
        "swelling",
        "pain",
        "medication",
        "appetite",
        "weight",
        "fatigue",
        "tired",
        "hunger",
        "headache",
        "recovery",
        "body"
      ]
    },
    {
      id: "environment",
      label: "Environment",
      fallbackTitle: "Environment signal",
      keywords: [
        "sunlight",
        "sun",
        "light",
        "weather",
        "temperature",
        "travel",
        "cold",
        "heat",
        "climate",
        "environment"
      ]
    },
    {
      id: "activity",
      label: "Activity",
      fallbackTitle: "Activity signal",
      keywords: [
        "movement",
        "exercise",
        "walking",
        "walked",
        "run",
        "ran",
        "workout",
        "sedentary",
        "coding",
        "sprint",
        "activity"
      ]
    },
    {
      id: "psychological",
      label: "Psychological",
      fallbackTitle: "Psychological signal",
      keywords: [
        "mood",
        "anxiety",
        "uncertainty",
        "focus",
        "energy",
        "worried",
        "calm",
        "stress",
        "attention",
        "mental"
      ]
    },
    {
      id: "social",
      label: "Social",
      fallbackTitle: "Social signal",
      keywords: [
        "family",
        "friends",
        "isolation",
        "conversation",
        "social",
        "meeting",
        "call",
        "lonely",
        "community"
      ]
    }
  ],
  rating: {
    positiveLabel: "body budget",
    negativeLabel: "body budget",
    positiveKeywords: [
      "strengthened",
      "restored",
      "replenished",
      "stabilized",
      "stable",
      "recovered",
      "recovery",
      "deposit",
      "increased energy",
      "aligned",
      "calm",
      "refreshed",
      "deep sleep",
      "morning light"
    ],
    negativeKeywords: [
      "consumed",
      "weakened",
      "reduced",
      "fatigue",
      "tired",
      "exhausted",
      "drained",
      "pain",
      "headache",
      "uncertainty",
      "anxiety",
      "stress",
      "swelling",
      "constipation",
      "low energy",
      "drop",
      "decline"
    ],
    depletingExpectationKeywords: [
      "low",
      "fatigue",
      "tired",
      "exhausted",
      "exhaustion",
      "drop",
      "decline",
      "worse",
      "difficult",
      "hard",
      "stress",
      "drain"
    ]
  },
  agent: {
    name: "DeBio",
    productRules,
    toneRules
  },
  copy: {
    tagline: "Debug your body budget",
    promptHint: "Tap and talk about how's your day going.",
    processingSignal: "Processing your signal…",
    voiceUnavailableDescription: "Open DeBio in a browser with Web Speech API support.",
    emptyTranscriptError: "No speech was detected. Tap the logo and try again.",
    extractError: "Could not summarise the recording. Try speaking again.",
    timelineEmpty: "Signals and prediction errors will appear here after you record by voice.",
    ledgerEmpty:
      "Ledger entries will appear here as expectations, observations, and model updates are recorded."
  }
} satisfies DomainProfile;

export default profile;
