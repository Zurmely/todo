import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MarkdownPreview: ToolDefinition = defineTool({
  slug: "markdown-preview",
  category: "texto",
  title: "Pré-visualização Markdown",
  description: "Visualize Markdown renderizado em HTML sanitizado.",
  keywords: ["markdown","preview","html"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/MarkdownPreview.tsx"),
});
