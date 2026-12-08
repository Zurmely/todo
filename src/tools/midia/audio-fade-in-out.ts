import { defineTool } from "../define";

export const audioFadeInOutTool = defineTool({
  slug: "audio-fade-in-out",
  category: "midia",
  title: "Audio Fade In / Out",
  description: "Audio Fade In / Out: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["audio-fade-in-out","midia","ferramenta","pt-BR"],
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
