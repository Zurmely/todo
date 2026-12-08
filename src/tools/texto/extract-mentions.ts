import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ExtractMentions: ToolDefinition = defineTool({
  slug: "extract-mentions",
  category: "texto",
  title: "Extrair menções",
  description: "Encontre menções @usuario no texto.",
  keywords: ["menções","@","extrair"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ExtractMentions.tsx"),
});
