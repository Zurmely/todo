import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const VatCalculator: ToolDefinition = defineTool({
  slug: "vat-calculator",
  category: "utilidades",
  title: "Imposto sobre valor",
  description: "Acrescente ou remova percentual de imposto. Processamento 100% no navegador.",
  keywords: ["imposto","iva"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/VatCalculator.tsx"),
});
