import { defineTool } from "../define";

export const cpmCalculatorTool = defineTool({
  slug: "cpm-calculator",
  category: "negocios",
  title: "Calculadora de CPM",,
  description: "Calcule CPM com base em impressões e valor gasto em mídia.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["CPM Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
