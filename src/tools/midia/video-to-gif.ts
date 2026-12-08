import { defineTool } from "../define";

export const videoToGifTool = defineTool({
  slug: "video-to-gif",
  category: "midia",
  title: "Vídeo para GIF",,
  description: "Transforme um trecho de vídeo em GIF animado.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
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
