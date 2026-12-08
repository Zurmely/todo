import { defineTool } from "../define";

export const audioJoinerTool = defineTool({
  slug: "audio-joiner",
  category: "midia",
  title: "Audio Joiner",
  description: "Audio Joiner: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["audio-joiner","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Joiner"],
  island: () => import("@/components/tools/ToolHost"),
});
