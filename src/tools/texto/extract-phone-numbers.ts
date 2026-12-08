import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ExtractPhoneNumbers: ToolDefinition = defineTool({
  slug: "extract-phone-numbers",
  category: "texto",
  title: "Extrair telefones",
  description: "Detecte números de telefone em texto livre.",
  keywords: ["telefone","extrair","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ExtractPhoneNumbers.tsx"),
});
