import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const WorkingDays: ToolDefinition = defineTool({
  slug: "working-days",
  category: "utilidades",
  title: "Dias úteis",
  description: "Conte dias úteis entre duas datas (seg–sex). Processamento 100% no navegador.",
  keywords: ["dias úteis","calendário"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/WorkingDays.tsx"),
});
