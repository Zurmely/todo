import { defineTool } from "../define";

export const rotateFlipVideoTool = defineTool({
  slug: "rotate-flip-video",
  category: "midia",
  title: "Rotate / Flip Video",
  description: "Rotate / Flip Video: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["rotate-flip-video","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Rotate / Flip Video"],
  island: () => import("@/components/tools/ToolHost"),
});
