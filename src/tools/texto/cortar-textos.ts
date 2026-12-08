import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CortarTextos: ToolDefinition = defineTool({
  slug: "cortar-textos",
  category: "texto",
  title: "Cortar textos",
  description: "Limite o texto a 140 caracteres com reticências.",
  keywords: ["cortar","truncar","texto"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/CortarTextos.tsx"),
});
