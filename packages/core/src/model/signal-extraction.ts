import { isBodyBudgetRating, rateSignalBudget, type BodyBudgetRating } from "../body-budget.js";
import {
  defaultFactorId,
  factorIds,
  isProfileFactor,
  type DomainProfile
} from "../domain-profile.js";

export interface ExtractedSignal {
  title: string;
  description: string;
  factor: string;
  budgetRating: BodyBudgetRating;
}

export interface SignalExtractionRequest {
  transcript: string;
  toneRules: string;
  productRules: string;
  temperament?: string;
}

const WEAK_PHRASES: Array<[RegExp, string]> = [
  [/\bcorrelated with\b/gi, "strengthened"],
  [/\bcoincided with\b/gi, "aligned with"],
  [/\bassociated with\b/gi, "linked to"],
  [/\bmaybe\b/gi, ""],
  [/\bperhaps\b/gi, ""],
  [/\byou should\b/gi, ""],
  [/\byou failed\b/gi, ""],
  [/\bthis will happen\b/gi, ""]
];

const FILLER_PATTERN =
  /^(?:um+|uh+|like|so|well|i|i'm|i've|i'd|me|my|the)\b[\s,.]*/gi;

export function composeSignalExtractionPrompt(
  request: SignalExtractionRequest,
  profile: DomainProfile
): string {
  const factors = factorIds(profile).join(", ");

  return [
    `Extract one ${profile.agent.name} signal from the voice transcript.`,
    "Return JSON only with keys: title, description, factor, budgetRating.",
    "",
    "Constraints:",
    "- title: short label, 2-5 words, sentence case, no trailing period",
    "- description: one short mechanistic sentence, past tense, calm and hopeful",
    `- factor: exactly one of: ${factors}`,
    `- budgetRating: positive if the observation improved ${profile.rating.positiveLabel}, negative if it reduced ${profile.rating.negativeLabel}`,
    "",
    "## Product rules",
    request.productRules,
    "",
    "## Tone rules",
    request.toneRules,
    request.temperament ? `\n## Temperament\n${request.temperament}` : "",
    "",
    "## Transcript",
    request.transcript.trim()
  ]
    .filter(Boolean)
    .join("\n");
}

export function parseSignalExtractionResponse(
  text: string,
  profile: DomainProfile
): ExtractedSignal | null {
  const trimmed = text.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return null;
  }

  try {
    const parsed = JSON.parse(jsonMatch[0]) as {
      title?: string;
      description?: string;
      factor?: string;
      budgetRating?: string;
    };

    if (!parsed.title?.trim() || !parsed.description?.trim() || !parsed.factor?.trim()) {
      return null;
    }

    const factor = parsed.factor.trim().toLowerCase();
    if (!isProfileFactor(profile, factor)) {
      return null;
    }

    const description = applyToneRules(parsed.description);
    const budgetRating = parsed.budgetRating?.trim().toLowerCase();

    return {
      title: normalizeTitle(parsed.title),
      description,
      factor,
      budgetRating:
        budgetRating && isBodyBudgetRating(budgetRating)
          ? budgetRating
          : rateSignalBudget(`${parsed.title} ${description}`, profile.rating)
    };
  } catch {
    return null;
  }
}

function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function stripFillers(text: string): string {
  let next = text.trim();

  for (let index = 0; index < 4; index++) {
    const cleaned = next.replace(FILLER_PATTERN, "").trim();
    if (cleaned === next) {
      break;
    }
    next = cleaned;
  }

  return next;
}

function normalizeTitle(text: string): string {
  const words = normalizeWhitespace(stripFillers(text))
    .replace(/[.!?]+$/g, "")
    .split(/\s+/)
    .slice(0, 5);

  if (words.length === 0) {
    return "Observation";
  }

  const title = words.join(" ");
  return title.charAt(0).toUpperCase() + title.slice(1);
}

function applyToneRules(text: string): string {
  let next = normalizeWhitespace(text);

  for (const [pattern, replacement] of WEAK_PHRASES) {
    next = next.replace(pattern, replacement);
  }

  next = normalizeWhitespace(next);
  if (!next) {
    return "Recorded an observation.";
  }

  next = next.charAt(0).toLowerCase() + next.slice(1);
  if (!/[.!?]$/.test(next)) {
    next += ".";
  }

  return next;
}

function classifyFactor(transcript: string, profile: DomainProfile): string {
  const lower = transcript.toLowerCase();
  let best = defaultFactorId(profile);
  let bestScore = 0;

  for (const factor of profile.factors) {
    const score = factor.keywords.reduce((total, keyword) => {
      return total + (lower.includes(keyword) ? 1 : 0);
    }, 0);

    if (score > bestScore) {
      best = factor.id;
      bestScore = score;
    }
  }

  return best;
}

function buildDescription(transcript: string): string {
  const cleaned = applyToneRules(stripFillers(transcript));
  const clauses = cleaned
    .split(/[.!?]+/)
    .map((clause) => clause.trim())
    .filter(Boolean);

  const primary = clauses.at(-1) ?? clauses[0] ?? cleaned;
  const words = primary.split(/\s+/);

  if (words.length <= 18) {
    return applyToneRules(primary);
  }

  return applyToneRules(words.slice(-18).join(" "));
}

function buildTitle(transcript: string, factorId: string, profile: DomainProfile): string {
  const cleaned = stripFillers(transcript);
  const firstClause = cleaned.split(/[.,;!?]/)[0] ?? cleaned;
  const candidate = normalizeTitle(firstClause);

  if (candidate.length > 3 && candidate !== "Observation") {
    return candidate;
  }

  const factor = profile.factors.find((entry) => entry.id === factorId);
  return factor?.fallbackTitle ?? "Observation";
}

export function extractSignalFromTranscript(
  transcript: string,
  profile: DomainProfile
): ExtractedSignal {
  const normalized = normalizeWhitespace(transcript);

  if (!normalized) {
    throw new Error("Transcript is required.");
  }

  const factor = classifyFactor(normalized, profile);
  const title = buildTitle(normalized, factor, profile);
  const description = buildDescription(normalized);

  return {
    title,
    description,
    factor,
    budgetRating: rateSignalBudget(`${title} ${description} ${normalized}`, profile.rating)
  };
}
