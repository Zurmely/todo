import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SortLines: ToolDefinition = defineTool({
  slug: "sort-lines",
  category: "texto",
  title: "Ordenar linhas",
  description: "Ordene linhas de texto em ordem alfabética.",
  keywords: ["ordenar","linhas","alfabético"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/SortLines.tsx"),
});
