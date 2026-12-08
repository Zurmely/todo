import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const DecryptText: ToolDefinition = defineTool({
  slug: "decrypt-text",
  category: "texto",
  title: "Decrypt Text",
  description: "Decifre texto ROT13 no navegador.",
  keywords: ["decifrar","rot13"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/DecryptText.tsx"),
});
