import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SipCalculator: ToolDefinition = defineTool({
  slug: "sip-calculator",
  category: "utilidades",
  title: "Investimento recorrente (SIP)",
  description: "Valor futuro com aportes mensais e taxa. Processamento 100% no navegador.",
  keywords: ["investimento","mensal"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/SipCalculator.tsx"),
});
