import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const DiceRoller: ToolDefinition = defineTool({
  slug: "dice-roller",
  category: "utilidades",
  title: "Dice Roller & Coin Flip",
  description: "Role dados com Web Crypto; resultado local.",
  keywords: ["dado","sorteio","aleatório"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/DiceRoller.tsx"),
});
