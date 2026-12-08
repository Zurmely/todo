import { defineTool } from "../define";

export const threadSplitterTool = defineTool({
  slug: "thread-splitter",
  category: "social",
  title: "Thread Splitter",
  description: "Thread Splitter: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["thread-splitter","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Thread Splitter"],
  island: () => import("@/components/tools/ToolHost"),
});
