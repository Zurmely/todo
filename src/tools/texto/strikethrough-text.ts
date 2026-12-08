import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const StrikethroughText: ToolDefinition = defineTool({
  slug: "strikethrough-text",
  category: "texto",
  title: "Texto tachado",
  description: "Aplique estilo tachado Unicode. Processamento 100% no navegador.",
  keywords: ["tachado","unicode"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/StrikethroughText.tsx"),
});
