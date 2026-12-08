import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MortgageCalculator: ToolDefinition = defineTool({
  slug: "mortgage-calculator",
  category: "utilidades",
  title: "Calculadora de financiamento",
  description: "Estime a parcela de financiamento imobiliário. Processamento 100% no navegador.",
  keywords: ["financiamento","casa"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/MortgageCalculator.tsx"),
});
