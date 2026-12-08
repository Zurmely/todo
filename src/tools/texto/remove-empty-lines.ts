import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RemoveEmptyLines: ToolDefinition = defineTool({
  slug: "remove-empty-lines",
  category: "texto",
  title: "Remover linhas vazias",
  description: "Elimine linhas em branco do texto.",
  keywords: ["linhas","vazio","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/RemoveEmptyLines.tsx"),
});
