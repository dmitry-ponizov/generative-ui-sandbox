import { useState } from "react";
import type { FormSpec } from "../../schemas/uiSpec";

export function DynamicForm({
  title,
  fields,
  submitLabel,
}: Readonly<Omit<FormSpec, "type">>) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    console.log("form submitted:", values);
  };

  return (
    <div className="rounded-lg border border-line bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium">{title}</h3>
        <span className="font-mono text-xs uppercase text-stone-400">form</span>
      </div>

      <div className="flex flex-col gap-3">
        {fields.map((field) => (
          <label key={field.name} className="flex flex-col gap-1">
            <span className="text-sm text-stone-600">{field.label}</span>

            {field.fieldType === "select" ? (
              <select
                value={values[field.name] ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-blueprint"
              >
                <option value="" disabled>
                  Select…
                </option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.fieldType === "card" ? "text" : field.fieldType}
                inputMode={field.fieldType === "card" ? "numeric" : undefined}
                placeholder={field.placeholder}
                value={values[field.name] ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-blueprint"
              />
            )}
          </label>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="mt-4 w-full rounded-md bg-blueprint px-4 py-2 text-sm font-medium text-white hover:bg-blueprint/90"
      >
        {submitLabel}
      </button>

      {submitted && (
        <p className="mt-3 text-sm text-stone-500">
          Submitted — check the console.
        </p>
      )}
    </div>
  );
}
