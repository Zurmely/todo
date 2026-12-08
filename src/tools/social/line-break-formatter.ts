import { defineTool } from "../define";

export const lineBreakFormatterTool = defineTool({
  slug: "line-break-formatter",
  category: "social",
  title: "Line Break Formatter",
  description: "Line Break Formatter: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["line-break-formatter","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Line Break Formatter"],
  island: () => import("@/components/tools/ToolHost"),
});
