import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const LineNumbers: ToolDefinition = defineTool({
  slug: "line-numbers",
  category: "texto",
  title: "Numeração de linhas",
  description:
    "Adicione ou remova numeração nas linhas do texto. Tudo no navegador, sem enviar dados.",
  keywords: ["linhas", "numeração", "line numbers", "texto", "código"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/LineNumbers.tsx"),
});