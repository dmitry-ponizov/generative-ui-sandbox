const EXAMPLES = [
  "Generate a checkout form with shipping address and credit card fields",
  "Show me a table of active users with name, role and last login",
  "Show a revenue stat card for this month",
];

export function EmptyState({
  onPick,
}: Readonly<{ onPick: (example: string) => void }>) {
  return (
    <div className="mx-auto mt-16 w-full max-w-md rounded-lg border border-line bg-white p-6">
      <p className="text-sm text-stone-600">
        Describe a UI in plain words — the sandbox renders it as a real,
        interactive component right here.
      </p>
      <div className="mt-4 flex flex-col gap-2">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            onClick={() => onPick(example)}
            className="rounded-md border border-line px-3 py-2 text-left text-sm text-stone-700 hover:bg-blueprint-soft"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
