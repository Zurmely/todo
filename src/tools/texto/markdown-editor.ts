import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MarkdownEditor: ToolDefinition = defineTool({
  slug: "markdown-editor",
  category: "texto",
  title: "Editor Markdown",
  description: "Escreva Markdown com pré-visualização ao vivo e segura no navegador. Nada é enviado a um servidor.",
  keywords: ["markdown","editor","pré-visualização","texto"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: true,
  island: () => import("@/components/tools/texto/MarkdownEditor.tsx"),
});
