import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TextDiff: ToolDefinition = defineTool({
  slug: "text-diff",
  category: "texto",
  title: "Comparar textos",
  description: "Compare dois textos linha a linha.",
  keywords: ["diff","comparar","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/TextDiff.tsx"),
});
