import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ParagraphCounter: ToolDefinition = defineTool({
  slug: "paragraph-counter",
  category: "texto",
  title: "Contador de parágrafos",
  description:
    "Conte parágrafos e palavras por parágrafo. Separação por linha em branco. Processamento local.",
  keywords: ["parágrafos", "contador", "palavras", "texto", "paragraph"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ParagraphCounter.tsx"),
});