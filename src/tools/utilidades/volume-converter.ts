import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const VolumeConverter: ToolDefinition = defineTool({
  slug: "volume-converter",
  category: "utilidades",
  title: "Conversor de volume",
  description: "Litros, ml, galões e m³. Processamento 100% no navegador.",
  keywords: ["volume","litros"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/VolumeConverter.tsx"),
});
