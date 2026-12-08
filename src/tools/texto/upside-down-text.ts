import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const UpsideDownText: ToolDefinition = defineTool({
  slug: "upside-down-text",
  category: "texto",
  title: "Texto de cabeça para baixo",
  description: "Inverta caracteres para efeito flipped. Processamento 100% no navegador.",
  keywords: ["invertido","unicode"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/UpsideDownText.tsx"),
});
