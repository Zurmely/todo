import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CountdownTimer: ToolDefinition = defineTool({
  slug: "countdown-timer",
  category: "utilidades",
  title: "Countdown Timer",
  description: "Timer com contagem regressiva em segundos.",
  keywords: ["timer","countdown","segundos"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/CountdownTimer.tsx"),
});
