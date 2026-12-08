import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const WeightConverter: ToolDefinition = defineTool({
  slug: "weight-converter",
  category: "utilidades",
  title: "Conversor de peso",
  description: "kg, g, lb e oz. Processamento 100% no navegador.",
  keywords: ["peso","kg"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/WeightConverter.tsx"),
});
