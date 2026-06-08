<script setup lang="ts">
import { buildContextTimelineItems } from "~/utils/context-timeline";

const { signals, predictionErrors, ledger } = useDbioStore();

const timelineItems = computed(() =>
  buildContextTimelineItems(signals.value, predictionErrors.value)
);
</script>

<template>
  <UContainer class="flex flex-col gap-6 py-4 sm:gap-8 sm:py-6">
    <PromptPanel />

    <UCard
      variant="subtle"
      class="min-w-0 overflow-hidden"
      :ui="{ body: 'min-w-0 overflow-hidden p-4 sm:p-6' }"
    >
      <ContextTimeline :items="timelineItems" />
    </UCard>

    <LedgerSection :entries="ledger" />
  </UContainer>
</template>
