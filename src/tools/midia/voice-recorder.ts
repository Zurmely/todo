import { defineTool } from "../define";

export const voiceRecorderTool = defineTool({
  slug: "voice-recorder",
  category: "midia",
  title: "Gravador de voz",,
  description: "Grave voz pelo microfone e baixe o áudio capturado.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Voice Recorder"],
  island: () => import("@/components/tools/ToolHost"),
});
