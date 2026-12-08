import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const RoiCalculator: ToolDefinition = defineTool({
  slug: "roi-calculator",
  category: "utilidades",
  title: "ROI",
  description: "Retorno sobre investimento em percentual. Processamento 100% no navegador.",
  keywords: ["roi","investimento"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/RoiCalculator.tsx"),
});
