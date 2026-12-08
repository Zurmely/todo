import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SorteadorNumeros: ToolDefinition = defineTool({
  slug: "sorteador-numeros",
  category: "utilidades",
  title: "Sorteador de números",
  description: "Sorteie números inteiros aleatórios localmente.",
  keywords: ["sorteio","números","aleatório"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SorteadorNumeros.tsx"),
});
