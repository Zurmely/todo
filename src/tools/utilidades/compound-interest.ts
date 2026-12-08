import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CompoundInterest: ToolDefinition = defineTool({
  slug: "compound-interest",
  category: "utilidades",
  title: "Compound Interest",
  description: "Estime juros compostos com principal, taxa anual e anos.",
  keywords: ["juros","compostos","finanças"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/CompoundInterest.tsx"),
});
