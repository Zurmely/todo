import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ResolutionCalculator: ToolDefinition = defineTool({
  slug: "resolution-calculator",
  category: "utilidades",
  title: "Calculadora de resolução",
  description: "Megapixels e proporção largura × altura. Processamento 100% no navegador.",
  keywords: ["resolução","megapixel"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ResolutionCalculator.tsx"),
});
