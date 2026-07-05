export function FallbackCard({ message }: Readonly<{ message: string }>) {
  return (
    <div className="rounded-lg border border-line bg-white p-5">
      <p className="font-mono text-xs uppercase text-stone-400">unrecognized</p>
      <p className="mt-2 text-sm text-stone-600">{message}</p>
    </div>
  );
}
