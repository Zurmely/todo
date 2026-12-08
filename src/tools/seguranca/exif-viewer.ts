import { defineTool } from "../define";

export const exifViewerTool = defineTool({
  slug: "exif-viewer",
  category: "seguranca",
  title: "Visualizar EXIF",,
  description: "Inspecione metadados EXIF de imagens: câmera, data e GPS quando houver.",,
  keywords: ["senha","hash","token","chave","metadados","foto","pt-BR"],,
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
