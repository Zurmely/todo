import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const FractionCalculator: ToolDefinition = defineTool({
  slug: "fraction-calculator",
  category: "utilidades",
  title: "Fraction Calculator",
  description: "Some frações simples a/b + c/d.",
  keywords: ["fração","matemática"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/FractionCalculator.tsx"),
});
