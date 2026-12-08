import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const UnitConverter: ToolDefinition = defineTool({
  slug: "unit-converter",
  category: "utilidades",
  title: "Conversor de comprimento",
  description: "Converta metros, quilômetros, centímetros e pés localmente.",
  keywords: ["unidade","comprimento","converter"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/UnitConverter.tsx"),
});
