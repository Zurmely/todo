import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const AmountInWords: ToolDefinition = defineTool({
  slug: "amount-in-words",
  category: "utilidades",
  title: "Amount in Words (Cheque Writer)",
  description: "Valor numérico por extenso em reais para cheques e documentos.",
  keywords: ["cheque","extenso","reais"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/AmountInWords.tsx"),
});
