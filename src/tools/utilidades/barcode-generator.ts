import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const BarcodeGenerator: ToolDefinition = defineTool({
  slug: "barcode-generator",
  category: "utilidades",
  title: "Barcode Generator",
  description: "Monte payload EAN-13 a partir de 12 ou 13 dígitos (pré-visualização textual).",
  keywords: ["barcode","ean","código"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/BarcodeGenerator.tsx"),
});
