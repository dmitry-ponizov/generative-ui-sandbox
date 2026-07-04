export function Header({ isLive }: Readonly<{ isLive: boolean }>) {
  return (
    <header className="flex items-center gap-2 border-b border-line px-6 py-3">
      <span className="h-2 w-2 rounded-xs bg-blueprint" />
      <h1 className="font-mono text-sm font-medium">generative-ui-sandbox</h1>
      <span
        className={`ml-auto flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-xs uppercase ${
          isLive
            ? "border-blueprint/30 text-blueprint"
            : "border-line text-stone-400"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isLive ? "bg-blueprint" : "bg-stone-400"
          }`}
        />
        {isLive ? "live" : "mock"}
      </span>
    </header>
  );
}
