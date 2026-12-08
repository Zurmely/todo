import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const InflationCalculator: ToolDefinition = defineTool({
  slug: "inflation-calculator",
  category: "utilidades",
  title: "Inflation Calculator",
  description: "Ajuste um valor pelo índice percentual acumulado.",
  keywords: ["inflação","índice","valor"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/InflationCalculator.tsx"),
});
