import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const FindReplace: ToolDefinition = defineTool({
  slug: "find-replace",
  category: "texto",
  title: "Buscar e substituir",
  description: "Substitua trechos no texto com busca local no navegador.",
  keywords: ["buscar","substituir","replace"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/FindReplace.tsx"),
});
