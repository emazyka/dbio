import type { Signal } from "../types.js";

export interface ModelRequest {
  system: string;
  productRules: string;
  temperament: string;
  signals: Signal[];
}

export interface ModelResponse {
  text: string;
}

export interface ModelProvider {
  readonly id: string;
  complete(request: ModelRequest): Promise<ModelResponse>;
}

export function composeInsightPrompt(parts: {
  system: string;
  productRules: string;
  temperament: string;
  signals: Signal[];
}): ModelRequest {
  return {
    system: parts.system,
    productRules: parts.productRules,
    temperament: parts.temperament,
    signals: parts.signals
  };
}

export function formatModelRequest(request: ModelRequest): string {
  const signalLines = request.signals
    .map((signal) => {
      const note = signal.note ? ` — ${signal.note}` : "";
      return `- ${signal.name}${note}`;
    })
    .join("\n");

  return [
    request.system,
    "",
    "## Product rules",
    request.productRules,
    "",
    "## Temperament",
    request.temperament,
    "",
    "## Current signals",
    signalLines || "- none recorded"
  ].join("\n");
}

export class ModelProviderRegistry {
  readonly #providers = new Map<string, ModelProvider>();

  register(provider: ModelProvider): void {
    this.#providers.set(provider.id, provider);
  }

  get(id: string): ModelProvider | undefined {
    return this.#providers.get(id);
  }

  list(): ModelProvider[] {
    return [...this.#providers.values()];
  }
}
