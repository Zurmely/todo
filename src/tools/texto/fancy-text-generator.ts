import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const FancyTextGenerator: ToolDefinition = defineTool({
  slug: "fancy-text-generator",
  category: "texto",
  title: "Fancy Text Generator",
  description: "Aplique estilo Unicode destacado ao texto.",
  keywords: ["fancy","unicode","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/FancyTextGenerator.tsx"),
});
