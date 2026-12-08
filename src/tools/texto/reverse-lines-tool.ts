import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ReverseLinesTool: ToolDefinition = defineTool({
  slug: "reverse-lines-tool",
  category: "texto",
  title: "Inverter ordem das linhas",
  description: "Inverta a sequência de linhas no texto. Processamento 100% no navegador.",
  keywords: ["linhas","inverter"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ReverseLinesTool.tsx"),
});
