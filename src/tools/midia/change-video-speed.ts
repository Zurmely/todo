import { defineTool } from "../define";

export const changeVideoSpeedTool = defineTool({
  slug: "change-video-speed",
  category: "midia",
  title: "Change Video Speed",
  description: "Change Video Speed: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["change-video-speed","midia","ferramenta","pt-BR"],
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
