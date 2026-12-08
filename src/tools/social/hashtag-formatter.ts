import { defineTool } from "../define";

export const hashtagFormatterTool = defineTool({
  slug: "hashtag-formatter",
  category: "social",
  title: "Hashtag Formatter",
  description: "Hashtag Formatter: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["hashtag-formatter","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Hashtag Formatter"],
  island: () => import("@/components/tools/ToolHost"),
});
