import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ReadingTime: ToolDefinition = defineTool({
  slug: "reading-time",
  category: "texto",
  title: "Tempo de leitura",
  description: "Estime o tempo de leitura com base na contagem de palavras.",
  keywords: ["leitura","tempo","palavras"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ReadingTime.tsx"),
});
