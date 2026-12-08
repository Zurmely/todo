import { defineTool } from "../define";

export const removeAudioFromVideoTool = defineTool({
  slug: "remove-audio-from-video",
  category: "midia",
  title: "Remover áudio do vídeo",,
  description: "Gere uma versão muda do vídeo removendo a faixa de áudio.",,
  keywords: ["converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Remove Audio from Video"],
  island: () => import("@/components/tools/ToolHost"),
});
