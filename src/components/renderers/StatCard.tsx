import type { CardSpec } from "../../schemas/uiSpec";

export function StatCard({
  title,
  value,
  description,
}: Readonly<Omit<CardSpec, "type">>) {
  return (
    <div className="rounded-lg border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">{title}</p>
        <span className="font-mono text-xs uppercase text-stone-400">card</span>
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
      {description && (
        <p className="mt-1 text-sm text-stone-500">{description}</p>
      )}
    </div>
  );
}
