import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const FuelCostCalculator: ToolDefinition = defineTool({
  slug: "fuel-cost-calculator",
  category: "utilidades",
  title: "Fuel Cost Calculator",
  description: "Custo de combustível para uma distância e consumo.",
  keywords: ["combustível","viagem","custo"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/FuelCostCalculator.tsx"),
});
