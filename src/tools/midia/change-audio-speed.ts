import { defineTool } from "../define";

export const changeAudioSpeedTool = defineTool({
  slug: "change-audio-speed",
  category: "midia",
  title: "Change Audio Speed",
  description: "Change Audio Speed: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["change-audio-speed","midia","ferramenta","pt-BR"],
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
