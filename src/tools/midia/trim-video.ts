import { defineTool } from "../define";

export const trimVideoTool = defineTool({
  slug: "trim-video",
  category: "midia",
  title: "Trim Video",
  description: "Trim Video: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["trim-video","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Trim Video"],
  island: () => import("@/components/tools/ToolHost"),
});
