type SpeechRecognitionCtor = new () => SpeechRecognition;

type MicrophonePermission = "prompt" | "granted" | "denied" | "unsupported";

function getSpeechRecognition(): SpeechRecognitionCtor | null {
  if (!import.meta.client) {
    return null;
  }

  const win = window as Window & {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };

  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function isSecureContext(): boolean {
  return import.meta.client && window.isSecureContext;
}

export function useSpeechRecognition() {
  const isSupported = ref(false);
  const isRecording = ref(false);
  const isListening = ref(false);
  const isRequestingPermission = ref(false);
  const microphonePermission = ref<MicrophonePermission>("prompt");
  const error = ref<string | null>(null);

  let recognition: SpeechRecognition | null = null;
  let onTranscript: ((text: string, isFinal: boolean) => void) | null = null;
  let sessionActive = false;
  let micStream: MediaStream | null = null;
  let micPermissionPromise: Promise<boolean> | null = null;

  function bindRecognition(instance: SpeechRecognition) {
    instance.continuous = true;
    instance.interimResults = true;
    instance.lang = "en-US";

    instance.onresult = (event: SpeechRecognitionEvent) => {
      let interim = "";
      let finalText = "";

      for (let index = event.resultIndex; index < event.results.length; index++) {
        const result = event.results[index];
        if (!result) {
          continue;
        }

        const chunk = result[0]?.transcript ?? "";

        if (result.isFinal) {
          finalText += chunk;
        } else {
          interim += chunk;
        }
      }

      const text = finalText || interim;
      if (text && onTranscript) {
        onTranscript(text.trim(), Boolean(finalText));
      }
    };

    instance.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        error.value = "Microphone access was denied. Allow microphone access in your browser settings.";
        microphonePermission.value = "denied";
        stop();
        return;
      }

      if (event.error === "no-speech" || event.error === "aborted") {
        return;
      }

      error.value = "Speech recognition interrupted.";
    };

    instance.onend = () => {
      isListening.value = false;

      if (!sessionActive || !recognition || !onTranscript) {
        return;
      }

      try {
        recognition.start();
        isListening.value = true;
      } catch {
        // Recognition may already be restarting; session stays active.
      }
    };
  }

  function releaseMicrophone() {
    micStream?.getTracks().forEach((track) => track.stop());
    micStream = null;
  }

  async function syncMicrophonePermission() {
    if (!navigator.permissions?.query) {
      return;
    }

    try {
      const status = await navigator.permissions.query({
        name: "microphone" as PermissionName
      });
      microphonePermission.value = status.state as MicrophonePermission;
      status.onchange = () => {
        microphonePermission.value = status.state as MicrophonePermission;
      };
    } catch {
      // Permissions API for microphone is not available in this browser.
    }
  }

  function beginMicrophonePermissionRequest(): Promise<boolean> {
    if (micPermissionPromise) {
      return micPermissionPromise;
    }

    if (!isSecureContext()) {
      microphonePermission.value = "unsupported";
      error.value = "Microphone access requires HTTPS or localhost.";
      return Promise.resolve(false);
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      microphonePermission.value = "unsupported";
      error.value = "This browser does not support microphone access.";
      return Promise.resolve(false);
    }

    isRequestingPermission.value = true;
    error.value = null;

    micPermissionPromise = (async () => {
      try {
        releaseMicrophone();
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        microphonePermission.value = "granted";
        return true;
      } catch (cause) {
        microphonePermission.value = "denied";

        if (cause instanceof DOMException) {
          if (cause.name === "NotAllowedError" || cause.name === "PermissionDeniedError") {
            error.value =
              "Microphone access was denied. Allow microphone access in your browser to record by voice.";
            return false;
          }

          if (cause.name === "NotFoundError") {
            error.value = "No microphone was found on this device.";
            return false;
          }
        }

        error.value = "Could not access the microphone.";
        return false;
      } finally {
        isRequestingPermission.value = false;
        micPermissionPromise = null;
      }
    })();

    return micPermissionPromise;
  }

  function primeMicrophonePermission() {
    if (isRecording.value || microphonePermission.value === "granted") {
      return;
    }

    beginMicrophonePermissionRequest();
  }

  onMounted(async () => {
    const Ctor = getSpeechRecognition();
    isSupported.value = Boolean(Ctor);

    if (Ctor) {
      recognition = new Ctor();
      bindRecognition(recognition);
    }

    await syncMicrophonePermission();
  });

  onUnmounted(() => {
    stop();
    recognition = null;
    micPermissionPromise = null;
  });

  function startEngine() {
    if (!recognition) {
      return;
    }

    try {
      recognition.start();
      isListening.value = true;
    } catch {
      recognition.stop();
      recognition.start();
      isListening.value = true;
    }
  }

  async function start(handler: (text: string, isFinal: boolean) => void) {
    if (!recognition) {
      error.value = "Speech recognition is not supported in this browser.";
      return;
    }

    const granted = await beginMicrophonePermissionRequest();
    if (!granted) {
      return;
    }

    error.value = null;
    onTranscript = handler;
    sessionActive = true;
    isRecording.value = true;
    startEngine();
  }

  function stop() {
    sessionActive = false;
    isRecording.value = false;
    isListening.value = false;
    onTranscript = null;
    recognition?.stop();
    releaseMicrophone();
    micPermissionPromise = null;
  }

  function toggle(handler: (text: string, isFinal: boolean) => void) {
    if (isRecording.value) {
      stop();
      return;
    }

    void start(handler);
  }

  return {
    isSupported,
    isRecording,
    isRequestingPermission,
    error,
    primeMicrophonePermission,
    stop,
    toggle
  };
}
