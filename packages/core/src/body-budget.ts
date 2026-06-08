import type { DomainRating } from "./domain-profile.js";

export const BODY_BUDGET_RATINGS = ["positive", "negative"] as const;

export type BodyBudgetRating = (typeof BODY_BUDGET_RATINGS)[number];

export function isBodyBudgetRating(value: string): value is BodyBudgetRating {
  return (BODY_BUDGET_RATINGS as readonly string[]).includes(value);
}

function scoreKeywords(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();

  return keywords.reduce((total, keyword) => {
    return total + (lower.includes(keyword) ? 1 : 0);
  }, 0);
}

export function rateSignalBudget(text: string, rating: DomainRating): BodyBudgetRating {
  const replenishScore = scoreKeywords(text, rating.positiveKeywords);
  const consumeScore = scoreKeywords(text, rating.negativeKeywords);

  if (replenishScore > consumeScore) {
    return "positive";
  }

  if (consumeScore > replenishScore) {
    return "negative";
  }

  return "positive";
}

export function ratePredictionBudget(
  expected: string,
  observed: string,
  rating: DomainRating
): BodyBudgetRating {
  const expectedDepletion = scoreKeywords(expected, rating.depletingExpectationKeywords);
  const observedDepletion = scoreKeywords(observed, rating.depletingExpectationKeywords);

  if (expectedDepletion > observedDepletion) {
    return "positive";
  }

  if (observedDepletion > expectedDepletion) {
    return "negative";
  }

  return rateSignalBudget(`${expected} ${observed}`, rating);
}

export function budgetRatingIcon(ratingValue: BodyBudgetRating): string {
  return ratingValue === "positive" ? "i-lucide-arrow-up" : "i-lucide-arrow-down";
}
