import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SimpleInterest: ToolDefinition = defineTool({
  slug: "simple-interest",
  category: "utilidades",
  title: "Juros simples",
  description: "Estime juros simples a partir do principal, taxa anual e meses.",
  keywords: ["juros","simples","finanças"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SimpleInterest.tsx"),
});
