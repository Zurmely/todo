import { defineTool } from "../define";

export const markupCalculatorTool = defineTool({
  slug: "markup-calculator",
  category: "negocios",
  title: "Markup Calculator",
  description: "Markup Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["markup-calculator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Markup Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
