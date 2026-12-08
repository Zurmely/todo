import { defineTool } from "../define";

export const commissionCalculatorTool = defineTool({
  slug: "commission-calculator",
  category: "negocios",
  title: "Calculadora de comissão",,
  description: "Estime comissões sobre vendas com percentual e base informados.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Commission Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
