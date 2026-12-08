import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const LoanCalculator: ToolDefinition = defineTool({
  slug: "loan-calculator",
  category: "utilidades",
  title: "Calculadora de empréstimo",
  description: "Parcela mensal (sistema Price) no navegador. Processamento 100% no navegador.",
  keywords: ["empréstimo","parcela"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/LoanCalculator.tsx"),
});
