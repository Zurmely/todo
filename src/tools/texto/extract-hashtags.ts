import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ExtractHashtags: ToolDefinition = defineTool({
  slug: "extract-hashtags",
  category: "texto",
  title: "Extrair hashtags",
  description: "Liste hashtags (#) presentes no texto.",
  keywords: ["hashtag","social","extrair"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ExtractHashtags.tsx"),
});
