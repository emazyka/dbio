<script setup lang="ts">
const profile = useDomainProfile();

const {
  isSupported,
  isRecording,
  isRequestingPermission,
  speechError,
  primeMicrophonePermission,
  liveTranscript,
  isSpeechSession,
  isProcessing,
  processingError,
  toggleListening
} = useVoiceSignal();
</script>

<template>
  <section class="flex flex-col items-center gap-3 text-center sm:gap-4">
    <SpeechLogo
      :recording="isRecording"
      :disabled="!isSupported || isProcessing"
      :size="148"
      @prime="primeMicrophonePermission"
      @click="toggleListening"
    />

    <div
      v-if="isSpeechSession"
      class="flex w-full max-w-[360px] flex-col items-center gap-2 px-4"
    >
      <TranscriptRoll :text="liveTranscript" />

      <p
        v-if="isProcessing"
        class="flex items-center justify-center gap-2 text-xs text-muted"
      >
        <UIcon name="i-lucide-loader-circle" class="size-3.5 animate-spin" />
        {{ profile.copy.processingSignal }}
      </p>
    </div>

    <div
      v-else
      class="flex w-full max-w-[360px] flex-col items-center space-y-1 px-4"
      style="min-height: calc(0.875rem * 1.625 * 4 + 1.25rem)"
    >
      <p class="text-sm font-medium text-primary sm:text-base">
        {{ profile.copy.tagline }}
      </p>
      <p class="text-xs text-muted">
        <span v-if="isRequestingPermission">Allow microphone access in your browser…</span>
        <span v-else>{{ profile.copy.promptHint }}</span>
      </p>
    </div>

    <UAlert
      v-if="speechError"
      color="warning"
      variant="subtle"
      class="w-full max-w-lg"
      :title="speechError"
    />

    <UAlert
      v-else-if="processingError"
      color="warning"
      variant="subtle"
      class="w-full max-w-lg"
      :title="processingError"
    />

    <UAlert
      v-else-if="!isSupported"
      color="neutral"
      variant="subtle"
      class="w-full max-w-lg"
      title="Voice input unavailable"
      :description="profile.copy.voiceUnavailableDescription"
    />
  </section>
</template>
