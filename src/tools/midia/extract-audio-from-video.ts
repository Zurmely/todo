import { defineTool } from "../define";

export const extractAudioFromVideoTool = defineTool({
  slug: "extract-audio-from-video",
  category: "midia",
  title: "Extrair áudio do vídeo",,
  description: "Extraia a trilha de áudio de um vídeo em formato exportável.",,
  keywords: ["converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Extract Audio from Video"],
  island: () => import("@/components/tools/ToolHost"),
});
