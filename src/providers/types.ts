import type { UISpec } from "../schemas/uiSpec";

export interface IntentProvider {
  generate(prompt: string): Promise<UISpec | null>;
}

export interface ChatCompletion {
  choices?: { message?: { content?: string } }[];
}
