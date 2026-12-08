import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MarkdownLinkExtractor: ToolDefinition = defineTool({
  slug: "markdown-link-extractor",
  category: "texto",
  title: "Extrair links do Markdown",
  description: "Liste links no formato [rótulo](url) de um Markdown.",
  keywords: ["markdown","links","extrair"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/MarkdownLinkExtractor.tsx"),
});
