import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TextoParaHtml: ToolDefinition = defineTool({
  slug: "texto-para-html",
  category: "texto",
  title: "Converter texto para HTML",
  description: "Escape caracteres especiais para uso seguro em HTML.",
  keywords: ["html","escape","entidades"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/TextoParaHtml.tsx"),
});
