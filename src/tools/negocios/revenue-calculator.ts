import { defineTool } from "../define";

export const revenueCalculatorTool = defineTool({
  slug: "revenue-calculator",
  category: "negocios",
  title: "Revenue Calculator",
  description: "Revenue Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["revenue-calculator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Revenue Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
