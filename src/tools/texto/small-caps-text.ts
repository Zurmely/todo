import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const SmallCapsText: ToolDefinition = defineTool({
  slug: "small-caps-text",
  category: "texto",
  title: "Texto em small caps",
  description: "Aproxime small caps com letras unicode. Processamento 100% no navegador.",
  keywords: ["small caps","unicode"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/SmallCapsText.tsx"),
});
