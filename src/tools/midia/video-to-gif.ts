import { defineTool } from "../define";

export const videoToGifTool = defineTool({
  slug: "video-to-gif",
  category: "midia",
  title: "Video to GIF",
  description: "Video to GIF: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["video-to-gif","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Video to GIF"],
  island: () => import("@/components/tools/ToolHost"),
});
