import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MarkdownToHtml: ToolDefinition = defineTool({
  slug: "markdown-to-html",
  category: "texto",
  title: "Markdown para HTML",
  description: "Converta Markdown em HTML seguro para visualização local. Processamento 100% no navegador.",
  keywords: ["markdown","html"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/MarkdownToHtml.tsx"),
});
