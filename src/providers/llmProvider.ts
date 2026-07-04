import type { ChatCompletion, IntentProvider } from "./types";
import type { UISpec } from "../schemas/uiSpec";
import { uiSpecSchema } from "../schemas/uiSpec";
import { API_URL, MODEL, SYSTEM_PROMPT } from "./config";

const API_KEY = import.meta.env.VITE_OPENROUTER_KEY;

function parseSpec(content: string): UISpec | null {
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch {
    return null;
  }

  const result = uiSpecSchema.safeParse(parsed);
  return result.success ? result.data : null;
}

export const llmProvider: IntentProvider = {
  async generate(prompt) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!res.ok) throw new Error(`OpenRouter error: ${res.status}`);

    const data = (await res.json()) as ChatCompletion;
    const content = data.choices?.[0]?.message?.content;
    if (!content) return null;

    return parseSpec(content);
  },
};
