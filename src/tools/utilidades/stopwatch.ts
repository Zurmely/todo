import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const Stopwatch: ToolDefinition = defineTool({
  slug: "stopwatch",
  category: "utilidades",
  title: "Cronômetro",
  description: "Marque voltas e acompanhe intervalos com precisão de centésimos.",
  keywords: ["cronometrar", "voltas", "intervalo", "tempo"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/Stopwatch.tsx"),
});
