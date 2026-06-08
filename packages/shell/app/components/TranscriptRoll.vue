<script setup lang="ts">
defineProps<{
  text: string;
}>();
</script>

<template>
  <div
    class="roll-viewport w-full"
    role="log"
    aria-live="polite"
    aria-relevant="additions text"
  >
    <p class="roll-text text-center text-sm leading-relaxed font-medium text-highlighted">
      {{ text || "\u00a0" }}
    </p>
  </div>
</template>

<style scoped>
.roll-viewport {
  --roll-lines: 3;
  height: calc(0.875rem * 1.625 * var(--roll-lines));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    rgb(0 0 0 / 0.2) 18%,
    rgb(0 0 0 / 0.65) 38%,
    #000 52%,
    #000 100%
  );
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    rgb(0 0 0 / 0.2) 18%,
    rgb(0 0 0 / 0.65) 38%,
    #000 52%,
    #000 100%
  );
}

.roll-text {
  margin: 0;
  padding: 0 0.25rem;
  font-size: 0.875rem;
  line-height: 1.625;
}
</style>
