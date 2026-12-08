import { defineTool } from "../define";

export const videoFrameExtractorTool = defineTool({
  slug: "video-frame-extractor",
  category: "midia",
  title: "Extrair quadros do vídeo",,
  description: "Extraia quadros individuais do vídeo como imagens.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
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
