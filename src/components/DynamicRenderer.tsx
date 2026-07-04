import { registry } from "./registry";
import type { UISpec } from "../schemas/uiSpec";

export function DynamicRenderer({ spec }: Readonly<{ spec: UISpec }>) {
  const Component = registry[spec.type] as React.FC<UISpec>;
  return <Component {...spec} />;
}
