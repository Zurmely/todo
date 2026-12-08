import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SplitBill: ToolDefinition = defineTool({
  slug: "split-bill",
  category: "utilidades",
  title: "Dividir conta",
  description: "Valor por pessoa com gorjeta opcional. Processamento 100% no navegador.",
  keywords: ["conta","gorjeta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SplitBill.tsx"),
});
