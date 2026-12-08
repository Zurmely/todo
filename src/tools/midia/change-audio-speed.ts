import { defineTool } from "../define";

export const changeAudioSpeedTool = defineTool({
  slug: "change-audio-speed",
  category: "midia",
  title: "Velocidade do áudio",,
  description: "Altere a velocidade de reprodução do áudio mantendo o tom ou não.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Change Audio Speed"],
  island: () => import("@/components/tools/ToolHost"),
});
