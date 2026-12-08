import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RemoveDuplicateLines: ToolDefinition = defineTool({
  slug: "remove-duplicate-lines",
  category: "texto",
  title: "Remover linhas duplicadas",
  description: "Mantenha apenas a primeira ocorrência de cada linha. Processamento 100% no navegador.",
  keywords: ["linhas","duplicadas"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/RemoveDuplicateLines.tsx"),
});
