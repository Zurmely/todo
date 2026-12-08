import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MeuSistemaOperacional: ToolDefinition = defineTool({
  slug: "meu-sistema-operacional",
  category: "utilidades",
  title: "Meu sistema operacional",
  description: "SO e plataforma a partir do navegador. Processamento 100% no navegador.",
  keywords: ["sistema","so"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/MeuSistemaOperacional.tsx"),
});
