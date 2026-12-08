import { defineTool } from "../define";

export const profitMarginCalculatorTool = defineTool({
  slug: "profit-margin-calculator",
  category: "negocios",
  title: "Profit Margin Calculator",
  description: "Profit Margin Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["profit-margin-calculator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Profit Margin Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
