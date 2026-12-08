import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MarkdownFormatter: ToolDefinition = defineTool({
  slug: "markdown-formatter",
  category: "texto",
  title: "Formatador Markdown",
  description: "Formate e organize Markdown no navegador. Processamento 100% no navegador.",
  keywords: ["markdown","formatar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/MarkdownFormatter.tsx"),
});
