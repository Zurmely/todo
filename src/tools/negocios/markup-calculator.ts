import { defineTool } from "../define";

export const markupCalculatorTool = defineTool({
  slug: "markup-calculator",
  category: "negocios",
  title: "Calculadora de markup",,
  description: "Calcule markup sobre custo para chegar ao preço de venda desejado.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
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
