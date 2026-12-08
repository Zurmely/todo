import { defineTool } from "../define";

export const profitMarginCalculatorTool = defineTool({
  slug: "profit-margin-calculator",
  category: "negocios",
  title: "Calculadora de margem de lucro",,
  description: "Veja margem de lucro bruta e líquida a partir de custo e preço.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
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
