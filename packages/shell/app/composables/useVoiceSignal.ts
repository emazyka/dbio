import { extractSignalFromTranscript } from "@dbio/core";
import profile from "#dbio/profile";

export function useVoiceSignal() {
  const speech = useSpeechRecognition();
  const { record } = useSignalRecord();

  const transcriptParts = ref<string[]>([]);
  const interimTranscript = ref("");
  const pendingTranscript = ref("");
  const isProcessing = ref(false);
  const processingError = ref<string | null>(null);

  const liveTranscript = computed(() => {
    if (pendingTranscript.value) {
      return pendingTranscript.value;
    }

    return [...transcriptParts.value, interimTranscript.value].filter(Boolean).join(" ").trim();
  });

  const isSpeechSession = computed(
    () =>
      speech.isRecording.value ||
      isProcessing.value ||
      Boolean(pendingTranscript.value)
  );

  function resetSession() {
    transcriptParts.value = [];
    interimTranscript.value = "";
    pendingTranscript.value = "";
  }

  function onTranscript(text: string, isFinal: boolean) {
    if (isFinal) {
      transcriptParts.value = [...transcriptParts.value, text];
      interimTranscript.value = "";
      return;
    }

    interimTranscript.value = text;
  }

  async function extractTranscript(transcript: string) {
    isProcessing.value = true;
    processingError.value = null;

    try {
      const extracted = extractSignalFromTranscript(transcript, profile);
      record(extracted);
    } catch {
      processingError.value = profile.copy.extractError;
    } finally {
      isProcessing.value = false;
    }
  }

  async function toggleListening() {
    if (speech.isRecording.value) {
      speech.stop();
      await new Promise((resolve) => setTimeout(resolve, 250));

      const transcript = liveTranscript.value;

      if (!transcript) {
        resetSession();
        processingError.value = profile.copy.emptyTranscriptError;
        return;
      }

      pendingTranscript.value = transcript;
      transcriptParts.value = [];
      interimTranscript.value = "";
      await extractTranscript(transcript);
      pendingTranscript.value = "";
      return;
    }

    processingError.value = null;
    resetSession();
    speech.toggle(onTranscript);
  }

  return {
    isSupported: speech.isSupported,
    isRecording: speech.isRecording,
    isRequestingPermission: speech.isRequestingPermission,
    speechError: speech.error,
    primeMicrophonePermission: speech.primeMicrophonePermission,
    liveTranscript,
    isSpeechSession,
    isProcessing,
    processingError,
    toggleListening
  };
}
