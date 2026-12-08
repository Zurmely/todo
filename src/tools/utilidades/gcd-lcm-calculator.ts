import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const GcdLcmCalculator: ToolDefinition = defineTool({
  slug: "gcd-lcm-calculator",
  category: "utilidades",
  title: "GCD & LCM Calculator",
  description: "Máximo divisor comum e mínimo múltiplo comum.",
  keywords: ["mdc","mmc","matemática"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/GcdLcmCalculator.tsx"),
});
