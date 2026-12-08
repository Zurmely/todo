import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const Ean13Barcode: ToolDefinition = defineTool({
  slug: "ean-13-barcode",
  category: "utilidades",
  title: "EAN-13 Barcode",
  description: "Valide e formate código EAN-13 no cliente.",
  keywords: ["ean-13","barcode"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/Ean13Barcode.tsx"),
});
