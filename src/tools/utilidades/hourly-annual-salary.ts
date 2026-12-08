import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const HourlyAnnualSalary: ToolDefinition = defineTool({
  slug: "hourly-annual-salary",
  category: "utilidades",
  title: "Hourly ↔ Annual Salary",
  description: "Converta salário por hora e salário anual (40h/semana).",
  keywords: ["salário","hora","anual"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/HourlyAnnualSalary.tsx"),
});
