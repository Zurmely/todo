import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RatioCalculator: ToolDefinition = defineTool({
  slug: "ratio-calculator",
  category: "utilidades",
  title: "Razão entre números",
  description: "Simplifique e compare razões a:b. Processamento 100% no navegador.",
  keywords: ["razão","proporção"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RatioCalculator.tsx"),
});
