import { mockProvider } from "./mockProvider";
import { llmProvider } from "./llmProvider";

const hasApiKey = Boolean(import.meta.env.VITE_OPENROUTER_KEY);

export const provider = hasApiKey ? llmProvider : mockProvider;
export const isLive = hasApiKey;
