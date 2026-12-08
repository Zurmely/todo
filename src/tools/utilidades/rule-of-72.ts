import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RuleOf72: ToolDefinition = defineTool({
  slug: "rule-of-72",
  category: "utilidades",
  title: "Regra dos 72",
  description: "Tempo para dobrar capital a uma taxa anual. Processamento 100% no navegador.",
  keywords: ["regra 72","juros"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RuleOf72.tsx"),
});
