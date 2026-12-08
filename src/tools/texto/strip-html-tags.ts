import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const StripHtmlTags: ToolDefinition = defineTool({
  slug: "strip-html-tags",
  category: "texto",
  title: "Remover tags HTML",
  description: "Extraia texto simples de um fragmento HTML. Processamento 100% no navegador.",
  keywords: ["html","tags"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/StripHtmlTags.tsx"),
});
