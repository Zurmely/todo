import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SimbolosParaCopiar: ToolDefinition = defineTool({
  slug: "simbolos-para-copiar",
  category: "texto",
  title: "Símbolos para copiar",
  description: "Coleção de símbolos Unicode para copiar. Processamento 100% no navegador.",
  keywords: ["símbolos","unicode"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/SimbolosParaCopiar.tsx"),
});
