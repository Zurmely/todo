import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TimeCalculator: ToolDefinition = defineTool({
  slug: "time-calculator",
  category: "utilidades",
  title: "Calculadora de tempo",
  description: "Diferença entre horários do mesmo dia. Processamento 100% no navegador.",
  keywords: ["tempo","duração"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/TimeCalculator.tsx"),
});
