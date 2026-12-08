import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ShuffleLines: ToolDefinition = defineTool({
  slug: "shuffle-lines",
  category: "texto",
  title: "Embaralhar linhas",
  description: "Embaralhe a ordem das linhas do texto de forma aleatória.",
  keywords: ["linhas","aleatório"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ShuffleLines.tsx"),
});
