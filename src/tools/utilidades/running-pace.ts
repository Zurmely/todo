import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RunningPace: ToolDefinition = defineTool({
  slug: "running-pace",
  category: "utilidades",
  title: "Ritmo de corrida",
  description: "Min/km a partir de distância e tempo. Processamento 100% no navegador.",
  keywords: ["corrida","pace"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RunningPace.tsx"),
});
