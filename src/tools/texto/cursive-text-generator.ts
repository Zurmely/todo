import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CursiveTextGenerator: ToolDefinition = defineTool({
  slug: "cursive-text-generator",
  category: "texto",
  title: "Cursive Text Generator",
  description: "Estilo cursivo com caracteres Unicode matemáticos.",
  keywords: ["cursivo","unicode"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/CursiveTextGenerator.tsx"),
});
