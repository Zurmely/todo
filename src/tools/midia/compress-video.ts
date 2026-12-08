import { defineTool } from "../define";

export const compressVideoTool = defineTool({
  slug: "compress-video",
  category: "midia",
  title: "Comprimir vídeo",,
  description: "Reduza o tamanho do vídeo ajustando resolução e taxa de bits.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Compress Video"],
  island: () => import("@/components/tools/ToolHost"),
});
