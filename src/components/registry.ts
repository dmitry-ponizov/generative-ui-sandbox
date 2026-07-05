import { DataTable } from "./renderers/DataTable";
import { StatCard } from "./renderers/StatCard";
import { DynamicForm } from "./renderers/DynamicForm";

export const registry = {
  table: DataTable,
  card: StatCard,
  form: DynamicForm,
} as const;
