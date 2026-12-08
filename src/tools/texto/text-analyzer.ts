import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TextAnalyzer: ToolDefinition = defineTool({
  slug: "text-analyzer",
  category: "texto",
  title: "Analisador de texto",
  description: "Estatísticas de palavras, caracteres e leitura. Processamento 100% no navegador.",
  keywords: ["análise","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/TextAnalyzer.tsx"),
});
