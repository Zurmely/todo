import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const FancyTextToPlainText: ToolDefinition = defineTool({
  slug: "fancy-text-to-plain-text",
  category: "texto",
  title: "Fancy Text to Plain Text",
  description: "Remova estilos Unicode e normalize para ASCII legível.",
  keywords: ["plain","unicode","normalizar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/FancyTextToPlainText.tsx"),
});
