import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const UpcABarcode: ToolDefinition = defineTool({
  slug: "upc-a-barcode",
  category: "utilidades",
  title: "UPC-A",
  description: "Formate código UPC-A (12 dígitos). Processamento 100% no navegador.",
  keywords: ["upc","barcode"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/UpcABarcode.tsx"),
});
