import { defineTool } from "../define";

export const videoThumbnailsTool = defineTool({
  slug: "video-thumbnails",
  category: "midia",
  title: "Miniaturas de vídeo",,
  description: "Gere miniaturas em grade a partir de pontos do vídeo.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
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
