import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ProportionCalculator: ToolDefinition = defineTool({
  slug: "proportion-calculator",
  category: "utilidades",
  title: "Proporção",
  description: "Resolva a/b = c/x para x. Processamento 100% no navegador.",
  keywords: ["proporção","regra de três"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ProportionCalculator.tsx"),
});
