import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MarkdownDiff: ToolDefinition = defineTool({
  slug: "markdown-diff",
  category: "texto",
  title: "Diff de Markdown",
  description: "Compare dois documentos Markdown linha a linha.",
  keywords: ["markdown","diff","comparar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/MarkdownDiff.tsx"),
});
