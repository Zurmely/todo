import { defineTool } from "../define";

export const youtubeThumbnail1280720Tool = defineTool({
  slug: "youtube-thumbnail-1280720",
  category: "social",
  title: "Miniatura YouTube 1280×720",,
  description: "Dimensione miniatura 1280×720 para vídeos no YouTube.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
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
