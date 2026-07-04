import { useState } from "react";

const EXAMPLES = [
  "Generate a checkout form with shipping address and credit card fields",
  "Show me a table of active users with name, role and last login",
  "Show a revenue stat card for this month",
];

export default function App() {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (!input.trim()) return;
    console.log("prompt:", input);
    setInput("");
  };

  return (
    <div className="flex h-screen flex-col bg-paper text-ink">
      <header className="flex items-center gap-2 border-b border-line px-6 py-3">
        <span className="h-2 w-2 rounded-xs bg-blueprint" />
        <h1 className="font-mono text-sm font-medium">generative-ui-sandbox</h1>
      </header>

      <main className="dot-grid flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          <div className="mx-auto mt-16 w-full max-w-md rounded-lg border border-line bg-white p-6">
            <p className="font-mono text-xs uppercase text-blueprint">
              Workspace
            </p>
            <p className="mt-2 text-sm text-stone-600">
              Describe a UI in plain words — the sandbox renders it as a real,
              interactive component right here.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  onClick={() => setInput(ex)}
                  className="rounded-md border border-line px-3 py-2 text-left text-sm text-stone-700 hover:bg-blueprint-soft"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-line bg-white px-6 py-4">
        <div className="mx-auto flex max-w-3xl gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Describe the UI you want…"
            className="flex-1 rounded-md border border-line px-4 py-2 text-sm outline-none focus:border-blueprint"
          />
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className="rounded-md bg-blueprint px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            Render
          </button>
        </div>
      </footer>
    </div>
  );
}
