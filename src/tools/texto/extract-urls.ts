import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ExtractUrls: ToolDefinition = defineTool({
  slug: "extract-urls",
  category: "texto",
  title: "Extrair URLs",
  description: "Liste URLs http(s) encontradas no texto.",
  keywords: ["url","link","extrair"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ExtractUrls.tsx"),
});
