import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TipCalculator: ToolDefinition = defineTool({
  slug: "tip-calculator",
  category: "utilidades",
  title: "Calculadora de gorjeta",
  description: "Calcule gorjeta e total da conta no navegador.",
  keywords: ["gorjeta","conta","restaurante"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/TipCalculator.tsx"),
});
