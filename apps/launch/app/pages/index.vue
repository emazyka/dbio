<script setup lang="ts">
import apps from "../../data/apps.json";

type LaunchApp = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  path: string;
  theme: "emerald" | "blue";
  devPort: number;
};

const launchApps = apps as LaunchApp[];

function appHref(app: LaunchApp): string {
  if (import.meta.dev) {
    return `http://localhost:${app.devPort}/`;
  }

  // Relative to launchpad root — works on GitHub Pages project sites (e.g. /dbio/)
  return `${app.path}/`;
}

function accentClass(theme: LaunchApp["theme"]): string {
  return theme === "blue" ? "text-blue-400" : "text-emerald-400";
}
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-default text-default">
    <UContainer class="flex flex-1 flex-col gap-8 py-10 sm:gap-10 sm:py-14">
      <header class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-medium tracking-[0.2em] text-muted uppercase">
          DBio
        </p>
        <h1 class="mt-2 text-3xl font-semibold tracking-tight text-highlighted sm:text-4xl">
          Domain launchpad
        </h1>
        <p class="mt-3 text-sm text-muted sm:text-base">
          Pick a domain app. Each workspace shares signals, prediction error, and ledger primitives.
        </p>
      </header>

      <div class="grid gap-4 sm:grid-cols-2">
        <UCard
          v-for="app in launchApps"
          :key="app.id"
          variant="subtle"
          :ui="{ body: 'p-0' }"
          class="overflow-hidden transition-colors hover:ring-primary/30"
        >
          <a
            :href="appHref(app)"
            class="group flex h-full flex-col p-5 sm:p-6"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <h2 class="text-lg font-semibold text-highlighted">
                  {{ app.name }}
                </h2>
                <p class="mt-1 text-sm font-medium" :class="accentClass(app.theme)">
                  {{ app.tagline }}
                </p>
              </div>
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </div>
            <p class="mt-4 flex-1 text-sm leading-relaxed text-muted">
              {{ app.description }}
            </p>
          </a>
        </UCard>
      </div>
    </UContainer>
  </div>
</template>
