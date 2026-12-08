import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const PomodoroTimer: ToolDefinition = defineTool({
  slug: "pomodoro-timer",
  category: "utilidades",
  title: "Timer Pomodoro",
  description: "Sessões foco/descanso no cliente. Processamento 100% no navegador.",
  keywords: ["pomodoro","foco"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/PomodoroTimer.tsx"),
});
