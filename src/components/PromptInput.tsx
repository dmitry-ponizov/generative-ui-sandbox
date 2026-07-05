type Props = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
};

export function PromptInput({ value, onChange, onSubmit, disabled }: Readonly<Props>) {
  return (
    <footer className="border-t border-line bg-white px-6 py-4">
      <div className="mx-auto flex max-w-3xl gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          placeholder="Describe the UI you want…"
          className="flex-1 rounded-md border border-line px-4 py-2 text-sm outline-none focus:border-blueprint"
        />
        <button
          onClick={onSubmit}
          disabled={disabled || !value.trim()}
          className="rounded-md bg-blueprint px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
        >
          Render
        </button>
      </div>
    </footer>
  );
}
