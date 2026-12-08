import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CaseConverter: ToolDefinition = defineTool({
  slug: "case-converter",
  category: "texto",
  title: "Conversor de caixa",
  description: "Converta texto entre maiúsculas, minúsculas, título, camelCase, snake_case e mais.",
  keywords: ["maiúscula","minúscula","case","camelcase"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/CaseConverter.tsx"),
});
