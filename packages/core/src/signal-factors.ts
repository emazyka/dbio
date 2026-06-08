import { factorLabel, isProfileFactor, type DomainProfile } from "./domain-profile.js";

/** @deprecated Use profile.factors from DomainProfile */
export const SIGNAL_FACTORS = [
  "body",
  "environment",
  "activity",
  "psychological",
  "social"
] as const;

/** @deprecated Use profile factor ids */
export type SignalFactor = (typeof SIGNAL_FACTORS)[number];

/** @deprecated Use isProfileFactor(profile, value) */
export function isSignalFactor(value: string): value is SignalFactor {
  return (SIGNAL_FACTORS as readonly string[]).includes(value);
}

export function signalFactorLabel(profile: DomainProfile, factorId: string): string {
  return factorLabel(profile, factorId);
}
