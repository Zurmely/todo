import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const BmiCalculator: ToolDefinition = defineTool({
  slug: "bmi-calculator",
  category: "utilidades",
  title: "BMI Calculator",
  description: "Calcule o índice de massa corporal (IMC).",
  keywords: ["imc","bmi","saúde"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/BmiCalculator.tsx"),
});
