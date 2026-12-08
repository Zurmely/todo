import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const EncryptText: ToolDefinition = defineTool({
  slug: "encrypt-text",
  category: "texto",
  title: "Encrypt Text",
  description: "Cifra ROT13 reversível localmente (brinquedo educativo, não use para segredos).",
  keywords: ["cifrar","rot13","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/EncryptText.tsx"),
});
