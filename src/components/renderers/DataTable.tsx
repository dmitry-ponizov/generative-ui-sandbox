import type { TableSpec } from "../../schemas/uiSpec";

export function DataTable({
  title,
  columns,
  rows,
}: Readonly<Omit<TableSpec, "type">>) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h3 className="text-sm font-medium">{title}</h3>
        <span className="font-mono text-xs uppercase text-stone-400">
          table
        </span>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-2 text-left font-medium text-stone-500"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-line last:border-0 hover:bg-paper"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-2 text-stone-700">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
