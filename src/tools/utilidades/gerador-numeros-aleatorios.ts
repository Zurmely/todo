import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const GeradorNumerosAleatorios: ToolDefinition = defineTool({
  slug: "gerador-numeros-aleatorios",
  category: "utilidades",
  title: "Gerador de números aleatórios",
  description: "Gere números inteiros aleatórios com Web Crypto no intervalo escolhido.",
  keywords: ["aleatório","números","random"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/GeradorNumerosAleatorios.tsx"),
});
