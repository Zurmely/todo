import { defineTool } from "../define";

export const videoConverterWebmMp4Tool = defineTool({
  slug: "video-converter-webm-mp4",
  category: "midia",
  title: "Converter vídeo WebM / MP4",,
  description: "Converta vídeo entre WebM e MP4 conforme o destino de publicação.",,
  keywords: ["áudio","editar","exportar","pt-BR"],,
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
