import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const AgeCalculator: ToolDefinition = defineTool({
  slug: "age-calculator",
  category: "utilidades",
  title: "Age Calculator",
  description: "Calcule idade em anos a partir da data de nascimento.",
  keywords: ["idade","aniversário","data"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/AgeCalculator.tsx"),
});
