import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TextCleaner: ToolDefinition = defineTool({
  slug: "text-cleaner",
  category: "texto",
  title: "Limpador de texto",
  description: "Remova espaços extras e normalize espaços em branco.",
  keywords: ["limpar","espaços","texto"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/TextCleaner.tsx"),
});
