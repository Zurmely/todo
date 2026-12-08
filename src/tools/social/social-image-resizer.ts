import { defineTool } from "../define";

export const socialImageResizerTool = defineTool({
  slug: "social-image-resizer",
  category: "social",
  title: "Social Image Resizer",
  description: "Social Image Resizer: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["social-image-resizer","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Social Image Resizer"],
  island: () => import("@/components/tools/ToolHost"),
});
