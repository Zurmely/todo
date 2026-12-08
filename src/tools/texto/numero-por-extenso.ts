import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const NumeroPorExtenso: ToolDefinition = defineTool({
  slug: "numero-por-extenso",
  category: "texto",
  title: "Número por extenso",
  description: "Escreva números inteiros em português (até 999.999) no cliente.",
  keywords: ["extenso","número","português"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/NumeroPorExtenso.tsx"),
});
