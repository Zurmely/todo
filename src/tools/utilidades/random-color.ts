import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RandomColor: ToolDefinition = defineTool({
  slug: "random-color",
  category: "utilidades",
  title: "Cor aleatória",
  description: "Gere cores hexadecimais aleatórias. Processamento 100% no navegador.",
  keywords: ["cor","aleatório"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RandomColor.tsx"),
});
