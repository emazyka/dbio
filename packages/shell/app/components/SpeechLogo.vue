<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    recording?: boolean;
    disabled?: boolean;
    size?: number;
  }>(),
  {
    recording: false,
    disabled: false,
    size: 168
  }
);

const emit = defineEmits<{
  click: [];
  prime: [];
}>();

const dots = [
  { cx: 720, cy: 245, r: 31, delay: "0s" },
  { cx: 720, cy: 325, r: 25, delay: "0.1s" },
  { cx: 714, cy: 394, r: 19, delay: "0.2s" },
  { cx: 696, cy: 452, r: 14, delay: "0.3s" },
  { cx: 667, cy: 498, r: 10, delay: "0.4s" },
  { cx: 630, cy: 529, r: 7, delay: "0.5s" }
];

function handlePointerDown() {
  if (!props.disabled) {
    emit("prime");
  }
}

function handleClick() {
  if (!props.disabled) {
    emit("click");
  }
}
</script>

<template>
  <button
    type="button"
    class="speech-logo group mx-auto block overflow-visible p-2 transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
    :class="recording ? 'speech-logo--recording' : ''"
    :disabled="disabled"
    :aria-label="recording ? 'Stop recording' : 'Start recording'"
    :aria-pressed="recording"
    @pointerdown="handlePointerDown"
    @click="handleClick"
  >
    <svg
      :width="size"
      :height="size"
      viewBox="130 190 870 870"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="speech-logo__svg overflow-visible"
      aria-hidden="true"
    >
      <g transform="translate(170 230)">
        <path
          class="speech-logo__ring"
          d="M650 149.5C583.5 70 485 20 375 20C178.6 20 20 178.6 20 375C20 571.4 178.6 730 375 730C485 730 583.5 680 650 600.5"
          stroke="currentColor"
          stroke-width="46"
          stroke-linecap="round"
          stroke-opacity="0.2"
        />

        <text
          class="speech-logo__mark"
          x="375"
          y="443"
          text-anchor="middle"
          font-family="Inter, Helvetica Neue, Arial, sans-serif"
          font-size="210"
          font-weight="600"
          letter-spacing="-8"
          fill="currentColor"
        >
          DB
        </text>

        <g
          v-for="(dot, index) in dots"
          :key="index"
          :transform="`translate(${dot.cx} ${dot.cy})`"
        >
          <circle
            class="speech-logo__dot"
            :style="recording ? { animationDelay: dot.delay } : undefined"
            cx="0"
            cy="0"
            :r="dot.r"
            fill="currentColor"
          />
        </g>
      </g>
    </svg>
  </button>
</template>

<style scoped>
.speech-logo {
  color: var(--ui-text-highlighted, #102432);
}

.speech-logo__dot {
  color: var(--ui-color-primary-500);
  opacity: 0.72;
}

.speech-logo--recording .speech-logo__dot {
  animation: speech-dot-pulse 1.1s ease-in-out infinite;
}

.speech-logo--recording .speech-logo__mark {
  color: var(--ui-text-highlighted, #102432);
}

@keyframes speech-dot-pulse {
  0%,
  100% {
    opacity: 0.35;
    fill-opacity: 0.35;
  }

  50% {
    opacity: 1;
    fill-opacity: 1;
  }
}

.dark .speech-logo {
  color: var(--ui-text-highlighted, #e2e8f0);
}

.dark .speech-logo__dot {
  color: var(--ui-color-primary-400);
}
</style>
