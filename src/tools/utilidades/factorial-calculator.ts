import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const FactorialCalculator: ToolDefinition = defineTool({
  slug: "factorial-calculator",
  category: "utilidades",
  title: "Factorial Calculator",
  description: "Calcule o fatorial n! para inteiros a partir de zero.",
  keywords: ["fatorial","matemática"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/FactorialCalculator.tsx"),
});
