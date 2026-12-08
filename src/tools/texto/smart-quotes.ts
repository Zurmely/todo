import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SmartQuotes: ToolDefinition = defineTool({
  slug: "smart-quotes",
  category: "texto",
  title: "Aspas curvas para retas",
  description: "Substitua aspas tipográficas por aspas simples ASCII. Processamento 100% no navegador.",
  keywords: ["aspas","unicode"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/SmartQuotes.tsx"),
});
