import { defineTool } from "../define";

export const audioInspectorTool = defineTool({
  slug: "audio-inspector",
  category: "midia",
  title: "Audio Inspector",
  description: "Audio Inspector: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["audio-inspector","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Inspector"],
  island: () => import("@/components/tools/ToolHost"),
});
