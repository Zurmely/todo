import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const DuplicateWordFinder: ToolDefinition = defineTool({
  slug: "duplicate-word-finder",
  category: "texto",
  title: "Duplicate Word Finder",
  description: "Liste palavras repetidas em um texto.",
  keywords: ["duplicadas","palavras","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/DuplicateWordFinder.tsx"),
});
