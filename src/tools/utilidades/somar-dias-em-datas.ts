import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SomarDiasEmDatas: ToolDefinition = defineTool({
  slug: "somar-dias-em-datas",
  category: "utilidades",
  title: "Somar dias em datas",
  description: "Some ou subtraia dias a uma data inicial.",
  keywords: ["data","somar","calendário"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SomarDiasEmDatas.tsx"),
});
