import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const Metronome: ToolDefinition = defineTool({
  slug: "metronome",
  category: "utilidades",
  title: "Metrônomo",
  description: "BPM ajustável com clique sonoro local. Processamento 100% no navegador.",
  keywords: ["metrônomo","bpm"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/Metronome.tsx"),
});
