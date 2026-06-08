export type DomainFactor = {
  id: string;
  label: string;
  keywords: string[];
  fallbackTitle: string;
};

export type DomainRating = {
  positiveLabel: string;
  negativeLabel: string;
  positiveKeywords: string[];
  negativeKeywords: string[];
  depletingExpectationKeywords: string[];
};

export type DomainAgent = {
  name: string;
  productRules: string;
  toneRules: string;
};

export type DomainCopy = {
  tagline: string;
  promptHint: string;
  processingSignal: string;
  voiceUnavailableDescription: string;
  emptyTranscriptError: string;
  extractError: string;
  timelineEmpty: string;
  ledgerEmpty: string;
};

export type DomainProfile = {
  id: string;
  factors: DomainFactor[];
  rating: DomainRating;
  agent: DomainAgent;
  copy: DomainCopy;
};

export function factorIds(profile: DomainProfile): string[] {
  return profile.factors.map((factor) => factor.id);
}

export function isProfileFactor(profile: DomainProfile, value: string): boolean {
  return profile.factors.some((factor) => factor.id === value);
}

export function factorLabel(profile: DomainProfile, factorId: string): string {
  const factor = profile.factors.find((entry) => entry.id === factorId);
  if (factor) {
    return factor.label;
  }

  return factorId.charAt(0).toUpperCase() + factorId.slice(1);
}

export function defaultFactorId(profile: DomainProfile): string {
  return profile.factors[0]?.id ?? "default";
}
