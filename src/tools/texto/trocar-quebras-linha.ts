import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TrocarQuebrasLinha: ToolDefinition = defineTool({
  slug: "trocar-quebras-linha",
  category: "texto",
  title: "Normalizar quebras de linha",
  description: "Unifique CRLF/LF e troque quebras por espaço se desejar. Processamento 100% no navegador.",
  keywords: ["quebra de linha","crlf"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/TrocarQuebrasLinha.tsx"),
});
