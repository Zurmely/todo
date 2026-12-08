import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RandomNameGenerator: ToolDefinition = defineTool({
  slug: "random-name-generator",
  category: "utilidades",
  title: "Nome aleatório",
  description: "Gere nomes brasileiros aleatórios para testes de cadastro e mocks.",
  keywords: ["nome","aleatório"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RandomNameGenerator.tsx"),
});
