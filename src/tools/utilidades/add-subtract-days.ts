import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const AddSubtractDays: ToolDefinition = defineTool({
  slug: "add-subtract-days",
  category: "utilidades",
  title: "Add / Subtract Days",
  description: "Some dias a uma data (use valores negativos na ferramenta Somar dias).",
  keywords: ["data","dias","calendário"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/AddSubtractDays.tsx"),
});
