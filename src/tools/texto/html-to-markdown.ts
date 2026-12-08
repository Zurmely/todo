import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const HtmlToMarkdown: ToolDefinition = defineTool({
  slug: "html-to-markdown",
  category: "texto",
  title: "HTML to Markdown",
  description: "Converta HTML simples em Markdown no navegador.",
  keywords: ["html","markdown","converter"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/HtmlToMarkdown.tsx"),
});
