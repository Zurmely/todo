import { defineTool } from "../define";

export const compressVideoTool = defineTool({
  slug: "compress-video",
  category: "midia",
  title: "Compress Video",
  description: "Compress Video: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["compress-video","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Compress Video"],
  island: () => import("@/components/tools/ToolHost"),
});
