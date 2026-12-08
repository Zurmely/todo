import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RestoDivisao: ToolDefinition = defineTool({
  slug: "resto-divisao",
  category: "matematica",
  title: "Resto da divisão",
  description: "Calcule o resto (módulo) da divisão entre inteiros.",
  keywords: ["módulo","resto","divisão","aritmética"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Matemática"],
  featured: false,
  island: () => import("@/components/tools/matematica/RestoDivisao.tsx"),
});
