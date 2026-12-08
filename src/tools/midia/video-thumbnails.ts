import { defineTool } from "../define";

export const videoThumbnailsTool = defineTool({
  slug: "video-thumbnails",
  category: "midia",
  title: "Video Thumbnails",
  description: "Video Thumbnails: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["video-thumbnails","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Video Thumbnails"],
  island: () => import("@/components/tools/ToolHost"),
});
