import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RepeatedPhraseFinder: ToolDefinition = defineTool({
  slug: "repeated-phrase-finder",
  category: "texto",
  title: "Frases repetidas",
  description: "Liste palavras que se repetem no texto. Processamento 100% no navegador.",
  keywords: ["repetição","palavras"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/RepeatedPhraseFinder.tsx"),
});
