import { defineTool } from "../define";

export const videoConverterWebmMp4Tool = defineTool({
  slug: "video-converter-webm-mp4",
  category: "midia",
  title: "Video Converter (WebM / MP4)",
  description: "Video Converter (WebM / MP4): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["video-converter-webm-mp4","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Video Converter (WebM / MP4)"],
  island: () => import("@/components/tools/ToolHost"),
});
