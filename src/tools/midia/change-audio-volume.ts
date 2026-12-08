import { defineTool } from "../define";

export const changeAudioVolumeTool = defineTool({
  slug: "change-audio-volume",
  category: "midia",
  title: "Change Audio Volume",
  description: "Change Audio Volume: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["change-audio-volume","midia","ferramenta","pt-BR"],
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
