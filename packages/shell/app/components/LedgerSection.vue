<script setup lang="ts">
import type { LedgerEntry } from "@dbio/core";
import profile from "#dbio/profile";
import { buildLedgerVersions } from "~/utils/ledger-version";

const props = defineProps<{
  entries: LedgerEntry[];
}>();

const versions = computed(() => buildLedgerVersions(props.entries));
</script>

<template>
  <section class="space-y-6">
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-sm font-semibold text-highlighted">
        Ledger
      </h2>
      <UBadge color="neutral" variant="subtle">
        {{ entries.length }} entries
      </UBadge>
    </div>

    <UChangelogVersions
      v-if="versions.length"
      :versions="versions"
      :indicator="true"
      :indicator-motion="true"
      class="w-full"
      :ui="{ container: 'gap-y-10 sm:gap-y-12' }"
    />

    <p v-else class="text-sm text-muted">
      {{ profile.copy.ledgerEmpty }}
    </p>
  </section>
</template>
