import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ExponentRootCalculator: ToolDefinition = defineTool({
  slug: "exponent-root-calculator",
  category: "utilidades",
  title: "Exponent & Root Calculator",
  description: "Potências e raízes via expressão matemática.",
  keywords: ["potência","raiz","matemática"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ExponentRootCalculator.tsx"),
});
