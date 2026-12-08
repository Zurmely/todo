import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const PercentageChange: ToolDefinition = defineTool({
  slug: "percentage-change",
  category: "utilidades",
  title: "Variação percentual",
  description: "De um valor inicial para final, em %. Processamento 100% no navegador.",
  keywords: ["percentual","variação"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/PercentageChange.tsx"),
});
