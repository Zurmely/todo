import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const InformacoesCaractere: ToolDefinition = defineTool({
  slug: "informacoes-caractere",
  category: "texto",
  title: "Informações de caractere",
  description: "Veja ponto de código Unicode e valor decimal de um caractere.",
  keywords: ["unicode","caractere"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/InformacoesCaractere.tsx"),
});
