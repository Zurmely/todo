import { defineTool } from "../define";

export const imagesToGifTool = defineTool({
  slug: "images-to-gif",
  category: "midia",
  title: "Imagens para GIF",,
  description: "Monte um GIF animado a partir de uma sequência de imagens.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Images to GIF"],
  island: () => import("@/components/tools/ToolHost"),
});
