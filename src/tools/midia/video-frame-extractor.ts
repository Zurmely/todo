import { defineTool } from "../define";

export const videoFrameExtractorTool = defineTool({
  slug: "video-frame-extractor",
  category: "midia",
  title: "Video Frame Extractor",
  description: "Video Frame Extractor: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["video-frame-extractor","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Video Frame Extractor"],
  island: () => import("@/components/tools/ToolHost"),
});
