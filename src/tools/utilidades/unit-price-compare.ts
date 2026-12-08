import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const UnitPriceCompare: ToolDefinition = defineTool({
  slug: "unit-price-compare",
  category: "utilidades",
  title: "Preço por unidade",
  description: "Compare R$/kg ou R$/litro entre embalagens. Processamento 100% no navegador.",
  keywords: ["preço","unidade"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/UnitPriceCompare.tsx"),
});
