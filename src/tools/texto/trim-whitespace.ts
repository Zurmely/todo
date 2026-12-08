import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TrimWhitespace: ToolDefinition = defineTool({
  slug: "trim-whitespace",
  category: "texto",
  title: "Remover espaços em branco",
  description: "Colapse espaços múltiplos e aparar extremidades.",
  keywords: ["trim","espaços","whitespace"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/TrimWhitespace.tsx"),
});
