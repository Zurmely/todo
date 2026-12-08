import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MarkdownToc: ToolDefinition = defineTool({
  slug: "markdown-toc",
  category: "texto",
  title: "Sumário Markdown",
  description: "Gere índice (TOC) a partir de títulos Markdown. Processamento 100% no navegador.",
  keywords: ["markdown","sumário","toc"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/MarkdownToc.tsx"),
});
