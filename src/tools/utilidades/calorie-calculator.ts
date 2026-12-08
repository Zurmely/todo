import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CalorieCalculator: ToolDefinition = defineTool({
  slug: "calorie-calculator",
  category: "utilidades",
  title: "Calorie Calculator (TDEE)",
  description: "Estimativa simples de gasto calórico diário (Mifflin-St Jeor).",
  keywords: ["calorias","tdee","metabolismo"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/CalorieCalculator.tsx"),
});
