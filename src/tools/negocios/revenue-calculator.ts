import { defineTool } from "../define";

export const revenueCalculatorTool = defineTool({
  slug: "revenue-calculator",
  category: "negocios",
  title: "Calculadora de receita",,
  description: "Projete receita multiplicando preço, volume e período informados.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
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
