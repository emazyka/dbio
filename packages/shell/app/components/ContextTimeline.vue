<script setup lang="ts">
import { signalFactorLabel } from "@dbio/core";
import profile from "#dbio/profile";
import type { ContextTimelineItem } from "~/utils/context-timeline";

const domainProfile = profile;

const props = defineProps<{
  items: ContextTimelineItem[];
}>();

function timelineItem(item: unknown): ContextTimelineItem {
  return item as ContextTimelineItem;
}

function indicatorClass(rating: ContextTimelineItem["budgetRating"]): string {
  return rating === "positive"
    ? "size-8 rounded-full bg-success/15 text-success ring ring-success/25"
    : "size-8 rounded-full bg-warning/15 text-warning ring ring-warning/25";
}

function sideCardClass(side: "observation" | "expectation"): string {
  return side === "observation"
    ? "rounded-md px-3 py-2 text-left ring ring-default sm:text-right"
    : "rounded-md px-3 py-2 text-left ring ring-default sm:text-left";
}
</script>

<template>
  <div class="w-full min-w-0 overflow-hidden">
    <UTimeline
      v-if="props.items.length"
      :items="props.items"
      color="primary"
      size="sm"
      class="w-full min-w-0"
      :ui="{
        root: 'relative w-full min-w-0',
        item: 'w-full min-w-0',
        description: 'px-3 py-2 ring ring-default mt-2 rounded-md text-default'
      }"
    >
      <template #comparison-indicator="scope">
        <span
          class="inline-flex items-center justify-center size-8 rounded-full bg-primary/15 text-primary ring ring-primary/25"
          aria-hidden="true"
        >
          <UIcon :name="timelineItem(scope.item).icon" class="size-4" />
        </span>
      </template>

      <template #comparison-wrapper="scope">
        <div
          class="col-start-1 row-start-2 w-full min-w-0 sm:col-start-1 sm:row-start-1"
          :class="sideCardClass('observation')"
        >
          <p v-if="timelineItem(scope.item).date" class="min-h-4 text-xs leading-4 text-muted">
            {{ timelineItem(scope.item).date }}
          </p>
          <p class="text-sm font-medium text-highlighted">
            {{ timelineItem(scope.item).observed }}
          </p>
          <p class="mt-1 text-xs text-muted">
            Observed
          </p>
        </div>

        <div
          class="col-start-1 row-start-3 w-full min-w-0 sm:col-start-3 sm:row-start-1"
          :class="sideCardClass('expectation')"
        >
          <p class="min-h-4 text-xs leading-4" aria-hidden="true">
            &nbsp;
          </p>
          <p class="text-sm font-medium text-highlighted">
            {{ timelineItem(scope.item).expected }}
          </p>
          <p class="mt-1 text-xs text-muted">
            Expected
          </p>
          <div v-if="timelineItem(scope.item).insight" class="mt-2">
            <p class="text-sm font-medium text-highlighted">
              Prediction error
            </p>
            <p class="mt-1 text-sm text-muted">
              {{ timelineItem(scope.item).insight }}
            </p>
          </div>
        </div>
      </template>

      <template #signal-indicator="scope">
        <span
          class="inline-flex items-center justify-center"
          :class="indicatorClass(timelineItem(scope.item).budgetRating)"
          :aria-label="timelineItem(scope.item).budgetRating === 'positive' ? 'Budget increased' : 'Budget decreased'"
        >
          <UIcon :name="timelineItem(scope.item).icon" class="size-4" />
        </span>
      </template>

      <template #signal-wrapper="scope">
        <p v-if="timelineItem(scope.item).date" class="text-xs text-muted">
          {{ timelineItem(scope.item).date }}
        </p>
        <p v-if="timelineItem(scope.item).title" class="text-sm font-medium text-highlighted">
          {{ timelineItem(scope.item).title }}
        </p>
        <div
          v-if="timelineItem(scope.item).description || timelineItem(scope.item).factor"
          class="mt-2 rounded-md px-3 py-2 ring ring-default"
        >
          <div class="flex items-start justify-between gap-3 sm:flex-row-reverse sm:text-right">
            <p v-if="timelineItem(scope.item).description" class="min-w-0 text-sm text-muted">
              {{ timelineItem(scope.item).description }}
            </p>
            <UBadge
              v-if="timelineItem(scope.item).factor"
              color="neutral"
              variant="subtle"
              class="shrink-0"
            >
              {{ signalFactorLabel(domainProfile, timelineItem(scope.item).factor!) }}
            </UBadge>
          </div>
        </div>
      </template>
    </UTimeline>

    <p v-else class="text-center text-sm text-muted">
      {{ domainProfile.copy.timelineEmpty }}
    </p>
  </div>
</template>
