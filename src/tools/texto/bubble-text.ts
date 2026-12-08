import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const BubbleText: ToolDefinition = defineTool({
  slug: "bubble-text",
  category: "texto",
  title: "Bubble Text",
  description: "Circule cada letra em estilo bolha Unicode.",
  keywords: ["bolha","unicode","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/BubbleText.tsx"),
});
