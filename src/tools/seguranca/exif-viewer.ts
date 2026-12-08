import { defineTool } from "../define";

export const exifViewerTool = defineTool({
  slug: "exif-viewer",
  category: "seguranca",
  title: "EXIF Viewer",
  description: "EXIF Viewer: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["exif-viewer","seguranca","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["EXIF Viewer"],
  island: () => import("@/components/tools/ToolHost"),
});
