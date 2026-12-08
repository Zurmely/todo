import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const GeradorNomes: ToolDefinition = defineTool({
  slug: "gerador-nomes",
  category: "texto",
  title: "Gerador de nomes",
  description: "Gere nomes brasileiros fictícios (nome e sobrenome) para protótipos e testes, 100% no navegador.",
  keywords: ["nomes","gerador","mock","brasil"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/GeradorNomes.tsx"),
});
