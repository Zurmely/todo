import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SavingsGoal: ToolDefinition = defineTool({
  slug: "savings-goal",
  category: "utilidades",
  title: "Meta de poupança",
  description: "Quanto guardar por mês para atingir um valor. Processamento 100% no navegador.",
  keywords: ["poupança","meta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SavingsGoal.tsx"),
});
