import { defineTool } from "../define";

export const resizeVideoTool = defineTool({
  slug: "resize-video",
  category: "midia",
  title: "Resize Video",
  description: "Resize Video: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["resize-video","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Resize Video"],
  island: () => import("@/components/tools/ToolHost"),
});
