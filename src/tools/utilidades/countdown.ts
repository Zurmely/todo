import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const Countdown: ToolDefinition = defineTool({
  slug: "countdown",
  category: "utilidades",
  title: "Countdown",
  description: "Contagem regressiva até uma data e hora escolhidas.",
  keywords: ["contagem","regressiva","timer"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/Countdown.tsx"),
});
