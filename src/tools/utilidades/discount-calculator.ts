import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const DiscountCalculator: ToolDefinition = defineTool({
  slug: "discount-calculator",
  category: "utilidades",
  title: "Calculadora de desconto",
  description: "Aplique um percentual de desconto sobre um preço.",
  keywords: ["desconto","preço","porcentagem"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/DiscountCalculator.tsx"),
});
