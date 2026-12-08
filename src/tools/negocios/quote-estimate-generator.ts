import { defineTool } from "../define";

export const quoteEstimateGeneratorTool = defineTool({
  slug: "quote-estimate-generator",
  category: "negocios",
  title: "Gerador de orçamento",,
  description: "Produza orçamento detalhado com validade e totais para enviar ao cliente.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Quote / Estimate Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
