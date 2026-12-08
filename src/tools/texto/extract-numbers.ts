import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ExtractNumbers: ToolDefinition = defineTool({
  slug: "extract-numbers",
  category: "texto",
  title: "Extrair números",
  description: "Liste números encontrados no texto.",
  keywords: ["números","extrair","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ExtractNumbers.tsx"),
});
