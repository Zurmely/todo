import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ContadorOcorrenciaPalavra: ToolDefinition = defineTool({
  slug: "contador-ocorrencia-palavra",
  category: "texto",
  title: "Contador de ocorrência de palavra",
  description: "Conte quantas vezes uma palavra aparece no texto.",
  keywords: ["ocorrência","palavra","contar"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ContadorOcorrenciaPalavra.tsx"),
});
