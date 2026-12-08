import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RemoverAcentos: ToolDefinition = defineTool({
  slug: "remover-acentos",
  category: "texto",
  title: "Remover acentos do texto",
  description: "Remova acentos e diacríticos para slugs, buscas ou normalização.",
  keywords: ["acentos","diacríticos","normalizar"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/RemoverAcentos.tsx"),
});
