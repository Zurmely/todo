import { defineTool } from "../define";

export const frequencySweepTool = defineTool({
  slug: "frequency-sweep",
  category: "midia",
  title: "Varredura de frequência",,
  description: "Reproduza varreduras de frequência para testar alto-falantes e equipamentos.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Frequency Sweep"],
  island: () => import("@/components/tools/ToolHost"),
});
