import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const DurationCalculator: ToolDefinition = defineTool({
  slug: "duration-calculator",
  category: "utilidades",
  title: "Duration Calculator",
  description: "Diferença entre duas horas no mesmo dia.",
  keywords: ["duração","horas","tempo"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/DurationCalculator.tsx"),
});
