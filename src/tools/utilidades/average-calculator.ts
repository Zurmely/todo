import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const AverageCalculator: ToolDefinition = defineTool({
  slug: "average-calculator",
  category: "utilidades",
  title: "Average Calculator",
  description: "Média aritmética de uma lista de números.",
  keywords: ["média","números"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/AverageCalculator.tsx"),
});
