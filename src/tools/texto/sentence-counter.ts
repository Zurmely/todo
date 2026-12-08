import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SentenceCounter: ToolDefinition = defineTool({
  slug: "sentence-counter",
  category: "texto",
  title: "Contador de frases",
  description:
    "Conte frases, comprimento médio e uma leitura rápida da densidade do texto. 100% no cliente.",
  keywords: ["frases", "sentenças", "contador", "legibilidade", "texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/SentenceCounter.tsx"),
});