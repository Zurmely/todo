import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CagrCalculator: ToolDefinition = defineTool({
  slug: "cagr-calculator",
  category: "utilidades",
  title: "CAGR Calculator",
  description: "Taxa de crescimento anual composta entre dois valores.",
  keywords: ["cagr","crescimento","investimento"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/CagrCalculator.tsx"),
});
