import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ToneGenerator: ToolDefinition = defineTool({
  slug: "tone-generator",
  category: "utilidades",
  title: "Gerador de tom",
  description: "Onda senoidal audível no navegador. Processamento 100% no navegador.",
  keywords: ["tom","frequência"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ToneGenerator.tsx"),
});
