import { defineTool } from "../define";

export const captionFormatterTool = defineTool({
  slug: "caption-formatter",
  category: "social",
  title: "Caption Formatter",
  description: "Caption Formatter: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["caption-formatter","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Caption Formatter"],
  island: () => import("@/components/tools/ToolHost"),
});
