import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const WordCounter: ToolDefinition = defineTool({
  slug: "word-counter",
  category: "texto",
  title: "Contador de palavras",
  description: "Conte palavras, caracteres, linhas e tempo de leitura no navegador.",
  keywords: ["palavras","contador","caracteres","texto"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/WordCounter.tsx"),
});
