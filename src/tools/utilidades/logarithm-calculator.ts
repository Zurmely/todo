import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const LogarithmCalculator: ToolDefinition = defineTool({
  slug: "logarithm-calculator",
  category: "utilidades",
  title: "Logaritmo",
  description: "Calcule log natural e log10 localmente. Processamento 100% no navegador.",
  keywords: ["logaritmo","ln"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/LogarithmCalculator.tsx"),
});
