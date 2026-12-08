import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ElectricityCostCalculator: ToolDefinition = defineTool({
  slug: "electricity-cost-calculator",
  category: "utilidades",
  title: "Electricity Cost Calculator",
  description: "Custo de energia = kWh × tarifa × consumo.",
  keywords: ["energia","kwh","conta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ElectricityCostCalculator.tsx"),
});
