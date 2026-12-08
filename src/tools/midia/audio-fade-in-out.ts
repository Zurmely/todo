import { defineTool } from "../define";

export const audioFadeInOutTool = defineTool({
  slug: "audio-fade-in-out",
  category: "midia",
  title: "Fade de áudio",,
  description: "Aplique fade de entrada e saída em áudio e exporte o arquivo ajustado.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Fade In / Out"],
  island: () => import("@/components/tools/ToolHost"),
});
