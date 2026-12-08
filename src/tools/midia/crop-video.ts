import { defineTool } from "../define";

export const cropVideoTool = defineTool({
  slug: "crop-video",
  category: "midia",
  title: "Crop Video",
  description: "Crop Video: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["crop-video","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Crop Video"],
  island: () => import("@/components/tools/ToolHost"),
});
