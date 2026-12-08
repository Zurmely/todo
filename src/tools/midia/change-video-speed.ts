import { defineTool } from "../define";

export const changeVideoSpeedTool = defineTool({
  slug: "change-video-speed",
  category: "midia",
  title: "Velocidade do vídeo",,
  description: "Acelere ou desacelere um vídeo e exporte a nova versão.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Change Video Speed"],
  island: () => import("@/components/tools/ToolHost"),
});
