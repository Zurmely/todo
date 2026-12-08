import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RelativeTime: ToolDefinition = defineTool({
  slug: "relative-time",
  category: "utilidades",
  title: "Tempo relativo",
  description: "Descreva há quanto tempo foi uma data. Processamento 100% no navegador.",
  keywords: ["tempo","relativo"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RelativeTime.tsx"),
});
