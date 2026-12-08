import { defineTool } from "../define";

export const waveformViewerTool = defineTool({
  slug: "waveform-viewer",
  category: "midia",
  title: "Visualizador de forma de onda",,
  description: "Exiba a forma de onda do áudio para revisar cortes e níveis.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Waveform Viewer"],
  island: () => import("@/components/tools/ToolHost"),
});
