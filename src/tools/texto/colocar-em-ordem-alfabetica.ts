import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ColocarEmOrdemAlfabetica: ToolDefinition = defineTool({
  slug: "colocar-em-ordem-alfabetica",
  category: "texto",
  title: "Colocar em ordem alfabética",
  description: "Ordene linhas de texto em ordem alfabética crescente.",
  keywords: ["ordenar","alfabético","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ColocarEmOrdemAlfabetica.tsx"),
});
