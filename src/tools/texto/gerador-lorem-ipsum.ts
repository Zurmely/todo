import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const GeradorLoremIpsum: ToolDefinition = defineTool({
  slug: "gerador-lorem-ipsum",
  category: "texto",
  title: "Gerador de Lorem Ipsum",
  description: "Gere texto placeholder Lorem Ipsum para layouts e protótipos.",
  keywords: ["lorem","ipsum","placeholder"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/GeradorLoremIpsum.tsx"),
});
