import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RandomPicker: ToolDefinition = defineTool({
  slug: "random-picker",
  category: "utilidades",
  title: "Sorteador de lista",
  description: "Escolha um item aleatório de uma lista. Processamento 100% no navegador.",
  keywords: ["sorteio","lista"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RandomPicker.tsx"),
});
