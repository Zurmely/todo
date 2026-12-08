import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const Iso8601Formatter: ToolDefinition = defineTool({
  slug: "iso-8601-formatter",
  category: "utilidades",
  title: "ISO 8601 Formatter",
  description: "Formate data/hora local em ISO 8601.",
  keywords: ["iso","8601","data"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/Iso8601Formatter.tsx"),
});
