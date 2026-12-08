import { defineTool } from "../define";

export const youtubeThumbnail1280720Tool = defineTool({
  slug: "youtube-thumbnail-1280720",
  category: "social",
  title: "YouTube Thumbnail (1280×720)",
  description: "YouTube Thumbnail (1280×720): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["youtube-thumbnail-1280720","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["YouTube Thumbnail (1280×720)"],
  island: () => import("@/components/tools/ToolHost"),
});
