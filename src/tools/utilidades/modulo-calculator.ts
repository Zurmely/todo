import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ModuloCalculator: ToolDefinition = defineTool({
  slug: "modulo-calculator",
  category: "utilidades",
  title: "Resto da divisão (módulo)",
  description: "a mod b para inteiros. Processamento 100% no navegador.",
  keywords: ["módulo","resto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ModuloCalculator.tsx"),
});
