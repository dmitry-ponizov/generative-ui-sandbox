# Generative UI Sandbox

Type a request in plain English, get a real interactive UI component rendered on the fly — a form, a data table, or a stat card.

## Examples

- *"Generate a checkout form with shipping address and credit card fields"* → interactive form
- *"Show me a table of active users with name, role and last login"* → data table with mock rows
- *"Show a revenue stat card for this month"* → stat card

## Run locally

```bash
git clone https://github.com/dmitry-ponizov/generative-ui-sandbox.git
cd generative-ui-sandbox
npm install
npm run dev
```

Open the printed localhost URL. Works out of the box in **mock mode** — no API key needed.

### Optional: live LLM

To use a real model instead of mocks, add an [OpenRouter](https://openrouter.ai) key:

```bash
# .env.local
VITE_OPENROUTER_KEY=sk-or-v1-...
```

The badge in the header switches from **mock** to **live**. Without a key the app falls back to mock automatically.

> Note: the LLM path uses OpenRouter's free tier, which has strict rate limits (~20 req/min) and a catalog that changes often. The model id is a single line in `src/providers/config.ts` and easy to swap. If a model is unavailable or rate-limited, the app degrades gracefully (error state with retry), and mock mode always works.

## How it works

```
prompt → provider → Zod validation → renderer → component
```

1. **Provider** turns the prompt into a UI spec (JSON). Two interchangeable implementations behind one `IntentProvider` interface: a **mock** (keyword matching) and an **LLM** (OpenRouter). Chosen by presence of an API key.
2. **Zod** validates the spec — the trust boundary between an unpredictable source and the UI. Invalid output never reaches a component.
3. **Renderer** maps the spec's `type` to a real React component. Adding a component = one schema + one component + one registry entry.

## Stack

React, TypeScript, Vite, Tailwind v4, React Query (mutation state), Zod (schema + types).

## Approach & tradeoffs

- **Schema-driven, not code-gen.** The model picks *which* component and *what* data — it never writes JSX. Components are predefined and type-safe. Safer and fully under design control.
- **Trust boundary via Zod.** One schema is the source of truth: it validates the LLM response *and* types the component props (`z.infer`). They can't drift apart.
- **Mock as a real fallback, not a stub.** Both sources go through the same interface and the same validation, so the app always works — even when free models are rate-limited or the catalog changes.
- **No backend (by design).** The task allowed mocking it. In production a server proxy would sit between the client and the LLM to hide the API key (currently in the client bundle) and hold retries/orchestration. That's just another `IntentProvider` — nothing else changes.
