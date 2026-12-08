import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TimeZoneConverter: ToolDefinition = defineTool({
  slug: "time-zone-converter",
  category: "utilidades",
  title: "Fuso horário",
  description: "Compare horário entre fusos IANA. Processamento 100% no navegador.",
  keywords: ["fuso","timezone"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/TimeZoneConverter.tsx"),
});
