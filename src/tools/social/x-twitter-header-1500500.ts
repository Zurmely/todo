import { defineTool } from "../define";

export const xTwitterHeader1500500Tool = defineTool({
  slug: "x-twitter-header-1500500",
  category: "social",
  title: "X / Twitter Header (1500×500)",
  description: "X / Twitter Header (1500×500): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["x-twitter-header-1500500","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["X / Twitter Header (1500×500)"],
  island: () => import("@/components/tools/ToolHost"),
});
