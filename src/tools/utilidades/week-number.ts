import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const WeekNumber: ToolDefinition = defineTool({
  slug: "week-number",
  category: "utilidades",
  title: "Número da semana",
  description: "Semana ISO de uma data. Processamento 100% no navegador.",
  keywords: ["semana","iso"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/WeekNumber.tsx"),
});
