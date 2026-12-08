import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const WorldClock: ToolDefinition = defineTool({
  slug: "world-clock",
  category: "utilidades",
  title: "Relógio mundial",
  description: "Hora atual em fusos escolhidos. Processamento 100% no navegador.",
  keywords: ["relógio","mundo"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/WorldClock.tsx"),
});
