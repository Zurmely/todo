import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TextRedactor: ToolDefinition = defineTool({
  slug: "text-redactor",
  category: "texto",
  title: "Redator de texto",
  description: "Encurte textos longos para pré-visualizações e legendas.",
  keywords: ["encurtar","resumo","texto"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/TextRedactor.tsx"),
});
