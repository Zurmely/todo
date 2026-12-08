import { defineTool } from "../define";

export const changeAudioVolumeTool = defineTool({
  slug: "change-audio-volume",
  category: "midia",
  title: "Volume do áudio",,
  description: "Normalize ou amplie o volume do áudio com controle de ganho.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Change Audio Volume"],
  island: () => import("@/components/tools/ToolHost"),
});
