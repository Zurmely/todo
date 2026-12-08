import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const GeradorLetrasDiferentes: ToolDefinition = defineTool({
  slug: "gerador-letras-diferentes",
  category: "texto",
  title: "Gerador de letras diferentes",
  description: "Transforme texto em estilos Unicode para apelidos e títulos chamativos.",
  keywords: ["letras","unicode","estilo"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/GeradorLetrasDiferentes.tsx"),
});
