import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SpeedConverter: ToolDefinition = defineTool({
  slug: "speed-converter",
  category: "utilidades",
  title: "Conversor de velocidade",
  description: "km/h, m/s e mph localmente. Processamento 100% no navegador.",
  keywords: ["velocidade","converter"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SpeedConverter.tsx"),
});
