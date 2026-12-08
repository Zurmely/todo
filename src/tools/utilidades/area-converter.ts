import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const AreaConverter: ToolDefinition = defineTool({
  slug: "area-converter",
  category: "utilidades",
  title: "Area Converter",
  description: "Converta metros quadrados em hectares e vice-versa.",
  keywords: ["área","hectare","m²"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/AreaConverter.tsx"),
});
