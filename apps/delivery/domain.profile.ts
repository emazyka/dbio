import type { DomainProfile } from "@dbio/core";

const productRules = `Delivery tracks explanations, not KPI dashboards.
Signals describe what appeared to consume or replenish operational capacity.
Use systems-debugger language focused on routes, demand, and crew load.
Remain calm and operational.`;

const toneRules = `Always:
- use past tense
- use operational, mechanistic language
- remain calm and constructive
- acknowledge uncertainty without sounding alarmist

Avoid:
- blame language, panic, catastrophizing, guaranteed outcomes
- "you should", "you failed", "this will happen"
- weak phrasing: correlated with, coincided with, associated with, maybe, perhaps

Prefer verbs:
- strengthened, weakened, stabilized, amplified, constrained, restored
- increased, reduced, consumed, replenished, cleared, backed up`;

const profile = {
  id: "delivery",
  factors: [
    {
      id: "capacity",
      label: "Capacity",
      fallbackTitle: "Capacity signal",
      keywords: [
        "driver",
        "crew",
        "staff",
        "shift",
        "overtime",
        "headcount",
        "availability",
        "capacity",
        "coverage",
        "handoff"
      ]
    },
    {
      id: "route",
      label: "Route",
      fallbackTitle: "Route signal",
      keywords: [
        "route",
        "traffic",
        "delay",
        "detour",
        "window",
        "dispatch",
        "hub",
        "last-mile",
        "mileage",
        "eta"
      ]
    },
    {
      id: "demand",
      label: "Demand",
      fallbackTitle: "Demand signal",
      keywords: [
        "orders",
        "volume",
        "peak",
        "surge",
        "backlog",
        "queue",
        "throughput",
        "demand",
        "spike",
        "batch"
      ]
    },
    {
      id: "customer",
      label: "Customer",
      fallbackTitle: "Customer signal",
      keywords: [
        "customer",
        "complaint",
        "callback",
        "promise",
        "sla",
        "on-time",
        "missed",
        "redelivery",
        "contact",
        "satisfaction"
      ]
    },
    {
      id: "infrastructure",
      label: "Infrastructure",
      fallbackTitle: "Infrastructure signal",
      keywords: [
        "vehicle",
        "van",
        "warehouse",
        "dock",
        "scanner",
        "system",
        "outage",
        "maintenance",
        "loading",
        "sort"
      ]
    }
  ],
  rating: {
    positiveLabel: "delivery budget",
    negativeLabel: "delivery budget",
    positiveKeywords: [
      "strengthened",
      "restored",
      "replenished",
      "stabilized",
      "stable",
      "cleared",
      "on-time",
      "coverage",
      "recovered",
      "buffer",
      "aligned",
      "ahead"
    ],
    negativeKeywords: [
      "consumed",
      "weakened",
      "reduced",
      "delay",
      "delayed",
      "backlog",
      "missed",
      "overrun",
      "congestion",
      "shortage",
      "outage",
      "spike",
      "strained"
    ],
    depletingExpectationKeywords: [
      "delay",
      "delayed",
      "backlog",
      "missed",
      "shortage",
      "spike",
      "surge",
      "congestion",
      "overrun",
      "strained",
      "worse",
      "difficult"
    ]
  },
  agent: {
    name: "Delivery",
    productRules,
    toneRules
  },
  copy: {
    tagline: "Debug your delivery budget",
    promptHint: "Tap and talk about how today's routes and demand are going.",
    processingSignal: "Processing your signal…",
    voiceUnavailableDescription: "Open Delivery in a browser with Web Speech API support.",
    emptyTranscriptError: "No speech was detected. Tap the logo and try again.",
    extractError: "Could not summarise the recording. Try speaking again.",
    timelineEmpty:
      "Signals and prediction errors will appear here after you record by voice.",
    ledgerEmpty:
      "Ledger entries will appear here as expectations, observations, and model updates are recorded."
  }
} satisfies DomainProfile;

export default profile;
