import type { IntentProvider } from "./types";
import type { UISpec } from "../schemas/uiSpec";

function match(rawPrompt: string): UISpec | null {
  const prompt = rawPrompt.toLowerCase();

  if (prompt.includes("form") || prompt.includes("checkout")) {
    return {
      type: "form",
      title: "Checkout",
      submitLabel: "Pay now",
      fields: [
        { name: "address", label: "Shipping address", fieldType: "text" },
        { name: "email", label: "Email", fieldType: "email" },
        { name: "card", label: "Credit card", fieldType: "card" },
      ],
    };
  }

  if (prompt.includes("table") || prompt.includes("users")) {
    return {
      type: "table",
      title: "Active users",
      columns: [
        { key: "name", header: "Name" },
        { key: "role", header: "Role" },
        { key: "lastLogin", header: "Last login" },
      ],
      rows: [
        { name: "Anna Kim", role: "Admin", lastLogin: "2 hours ago" },
        { name: "Ben Ford", role: "Editor", lastLogin: "Yesterday" },
        { name: "Cara Ng", role: "Viewer", lastLogin: "5 days ago" },
      ],
    };
  }

  if (prompt.includes("card") || prompt.includes("revenue")) {
    return {
      type: "card",
      title: "Revenue this month",
      value: "$48,200",
      description: "+12% vs last month",
    };
  }

  return null;
}

export const mockProvider: IntentProvider = {
  async generate(prompt) {
    await new Promise((r) => setTimeout(r, 500));
    return match(prompt);
  },
};
