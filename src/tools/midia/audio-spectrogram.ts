import { defineTool } from "../define";

export const audioSpectrogramTool = defineTool({
  slug: "audio-spectrogram",
  category: "midia",
  title: "Espectrograma de áudio",,
  description: "Visualize o espectrograma do áudio para analisar frequências ao longo do tempo.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Spectrogram"],
  island: () => import("@/components/tools/ToolHost"),
});
