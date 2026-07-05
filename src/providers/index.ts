import { mockProvider } from "./mockProvider";
import { llmProvider } from "./llmProvider";
import type { IntentProvider } from "./types";

const hasApiKey = Boolean(import.meta.env.VITE_OPENROUTER_KEY);

const liveWithFallback: IntentProvider = {
  async generate(prompt) {
    try {
      return await llmProvider.generate(prompt);
    } catch (err) {
      console.warn("Live provider failed, falling back to mock:", err);
      return mockProvider.generate(prompt);
    }
  },
};

export const provider = hasApiKey ? liveWithFallback : mockProvider;
