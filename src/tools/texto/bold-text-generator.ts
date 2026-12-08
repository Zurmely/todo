import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const BoldTextGenerator: ToolDefinition = defineTool({
  slug: "bold-text-generator",
  category: "texto",
  title: "Bold Text Generator",
  description: "Transforme texto em letras Unicode em negrito para redes sociais.",
  keywords: ["negrito","unicode","fancy"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/BoldTextGenerator.tsx"),
});
