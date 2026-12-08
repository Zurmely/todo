import { defineTool } from "../define";

export const conversionRateCalculatorTool = defineTool({
  slug: "conversion-rate-calculator",
  category: "negocios",
  title: "Calculadora de taxa de conversão",,
  description: "Converta visitas em vendas calculando taxa de conversão e funil básico.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Conversion Rate Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
