import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const EmiCalculator: ToolDefinition = defineTool({
  slug: "emi-calculator",
  category: "utilidades",
  title: "EMI Calculator",
  description: "Parcela mensal de financiamento (sistema Price).",
  keywords: ["emi","financiamento","parcela"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/EmiCalculator.tsx"),
});
