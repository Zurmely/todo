import { defineTool } from "../define";

export const audioTrimmerTool = defineTool({
  slug: "audio-trimmer",
  category: "midia",
  title: "Audio Trimmer",
  description: "Audio Trimmer: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["audio-trimmer","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Trimmer"],
  island: () => import("@/components/tools/ToolHost"),
});
