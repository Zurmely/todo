import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const DiferencaDiasEntreDatas: ToolDefinition = defineTool({
  slug: "diferenca-dias-entre-datas",
  category: "utilidades",
  title: "Diferença de dias entre datas",
  description: "Calcule quantos dias separam duas datas no calendário.",
  keywords: ["datas","dias","diferença"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/DiferencaDiasEntreDatas.tsx"),
});
