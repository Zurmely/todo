import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ItalicTextGenerator: ToolDefinition = defineTool({
  slug: "italic-text-generator",
  category: "texto",
  title: "Italic Text Generator",
  description: "Itálico Unicode para destaque em bios e posts.",
  keywords: ["itálico","unicode","fancy"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ItalicTextGenerator.tsx"),
});
