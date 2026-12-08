import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ScientificCalculatorPro: ToolDefinition = defineTool({
  slug: "scientific-calculator-pro",
  category: "utilidades",
  title: "Scientific Calculator Pro",
  description: "Avalie expressões aritméticas com parênteses no cliente.",
  keywords: ["calculadora","expressão","matemática"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ScientificCalculatorPro.tsx"),
});
