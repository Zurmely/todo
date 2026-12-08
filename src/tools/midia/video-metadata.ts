import { defineTool } from "../define";

export const videoMetadataTool = defineTool({
  slug: "video-metadata",
  category: "midia",
  title: "Video Metadata",
  description: "Video Metadata: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["video-metadata","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Video Metadata"],
  island: () => import("@/components/tools/ToolHost"),
});
