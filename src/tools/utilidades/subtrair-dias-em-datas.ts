import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SubtrairDiasEmDatas: ToolDefinition = defineTool({
  slug: "subtrair-dias-em-datas",
  category: "utilidades",
  title: "Subtrair dias em datas",
  description: "Subtraia dias de uma data inicial.",
  keywords: ["data","subtrair","calendário"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SubtrairDiasEmDatas.tsx"),
});
