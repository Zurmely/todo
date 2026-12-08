import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const BytesConverter: ToolDefinition = defineTool({
  slug: "bytes-converter",
  category: "utilidades",
  title: "Bytes Converter",
  description: "Converta bytes para kilobytes e megabytes.",
  keywords: ["bytes","mb","converter"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/BytesConverter.tsx"),
});
