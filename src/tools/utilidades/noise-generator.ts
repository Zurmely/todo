import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const NoiseGenerator: ToolDefinition = defineTool({
  slug: "noise-generator",
  category: "utilidades",
  title: "Ruído branco / rosa / marrom",
  description: "Ruído gerado localmente via Web Audio. Processamento 100% no navegador.",
  keywords: ["ruído","audio"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/NoiseGenerator.tsx"),
});
