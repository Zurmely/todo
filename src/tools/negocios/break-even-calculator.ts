import { defineTool } from "../define";

export const breakEvenCalculatorTool = defineTool({
  slug: "break-even-calculator",
  category: "negocios",
  title: "Calculadora de ponto de equilíbrio",,
  description: "Calcule o ponto de equilíbrio entre custos fixos, variáveis e preço de venda.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Break-even Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
