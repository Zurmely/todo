import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RemoveExtraSpaces: ToolDefinition = defineTool({
  slug: "remove-extra-spaces",
  category: "texto",
  title: "Remover espaços extras",
  description: "Reduza espaços múltiplos e aparar bordas do texto. Processamento 100% no navegador.",
  keywords: ["espaços","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/RemoveExtraSpaces.tsx"),
});
