import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const FreelanceRateCalculator: ToolDefinition = defineTool({
  slug: "freelance-rate-calculator",
  category: "utilidades",
  title: "Freelance Rate Calculator",
  description: "Hora desejada a partir de meta mensal e horas úteis.",
  keywords: ["freelance","hora","preço"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/FreelanceRateCalculator.tsx"),
});
