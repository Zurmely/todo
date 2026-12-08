import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const PrimeChecker: ToolDefinition = defineTool({
  slug: "prime-checker",
  category: "utilidades",
  title: "Número primo?",
  description: "Verifique se um inteiro é primo. Processamento 100% no navegador.",
  keywords: ["primo","matemática"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/PrimeChecker.tsx"),
});
