import { defineTool } from "../define";

export const screenRecorderTool = defineTool({
  slug: "screen-recorder",
  category: "midia",
  title: "Screen Recorder",
  description: "Screen Recorder: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["screen-recorder","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Screen Recorder"],
  island: () => import("@/components/tools/ToolHost"),
});
