import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const WeightedAverage: ToolDefinition = defineTool({
  slug: "weighted-average",
  category: "utilidades",
  title: "Média ponderada",
  description: "Média com pesos para cada valor. Processamento 100% no navegador.",
  keywords: ["média","ponderada"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/WeightedAverage.tsx"),
});
