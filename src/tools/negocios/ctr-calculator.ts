import { defineTool } from "../define";

export const ctrCalculatorTool = defineTool({
  slug: "ctr-calculator",
  category: "negocios",
  title: "Calculadora de CTR",,
  description: "Meça cliques sobre impressões para acompanhar CTR de campanhas.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["CTR Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
