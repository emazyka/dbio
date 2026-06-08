import {
  budgetRatingIcon,
  resolvePredictionBudgetRating,
  resolveSignalBudgetRating,
  type BodyBudgetRating,
  type PredictionError,
  type Signal
} from "@dbio/core";
import profile from "#dbio/profile";
import type { TimelineItem } from "@nuxt/ui";
import { formatContextDate } from "~/utils/format";

const PREDICTION_ERROR_ICON = "i-lucide-git-compare";

const TIMELINE_AXIS_GRID =
  "group relative !grid w-full min-w-0 grid-cols-1 items-start gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-x-4";

const TIMELINE_OBSERVATION_UI = {
  item: TIMELINE_AXIS_GRID,
  container: "mx-auto justify-self-center sm:col-start-2 sm:row-start-1",
  wrapper: "col-start-1 row-start-2 w-full min-w-0 sm:col-start-1 sm:row-start-1 sm:pe-3 sm:text-right"
} as const;

const TIMELINE_COMPARISON_UI = {
  item: TIMELINE_AXIS_GRID,
  container: "mx-auto justify-self-center sm:col-start-2 sm:row-start-1",
  wrapper: "contents w-full min-w-0",
  date: "hidden",
  title: "hidden",
  description: "hidden"
} as const;

export type ContextTimelineItem = TimelineItem & {
  kind: "signal" | "comparison";
  slot: "signal" | "comparison";
  budgetRating: BodyBudgetRating;
  factor?: string;
  observed?: string;
  expected?: string;
  insight?: string;
};

type SortableTimelineItem = ContextTimelineItem & {
  sortAt: string;
};

function buildSignalItem(signal: Signal): SortableTimelineItem {
  const budgetRating = resolveSignalBudgetRating(signal, profile.rating);

  return {
    kind: "signal",
    slot: "signal",
    value: `signal-${signal.id}`,
    sortAt: signal.observedAt ?? "",
    date: formatContextDate(signal.observedAt),
    title: signal.name,
    description: signal.note,
    factor: signal.category,
    budgetRating,
    icon: budgetRatingIcon(budgetRating),
    ui: TIMELINE_OBSERVATION_UI
  };
}

function buildComparisonItem(prediction: PredictionError): SortableTimelineItem {
  const budgetRating = resolvePredictionBudgetRating(prediction, profile.rating);

  return {
    kind: "comparison",
    slot: "comparison",
    value: `comparison-${prediction.id}`,
    sortAt: prediction.createdAt,
    date: formatContextDate(prediction.createdAt),
    observed: prediction.observed,
    expected: prediction.expected,
    insight: prediction.insight,
    budgetRating,
    icon: PREDICTION_ERROR_ICON,
    ui: TIMELINE_COMPARISON_UI
  };
}

export function buildContextTimelineItems(
  signals: Signal[],
  predictionErrors: PredictionError[]
): ContextTimelineItem[] {
  const items: SortableTimelineItem[] = [
    ...signals.map(buildSignalItem),
    ...predictionErrors.map(buildComparisonItem)
  ];

  return items
    .sort((left, right) => right.sortAt.localeCompare(left.sortAt))
    .map(({ sortAt, ...item }) => item);
}
