import { defineTool } from "../define";

export const cpcCalculatorTool = defineTool({
  slug: "cpc-calculator",
  category: "negocios",
  title: "Calculadora de CPC",,
  description: "Descubra o custo por clique a partir do investimento e dos cliques.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["CPC Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
