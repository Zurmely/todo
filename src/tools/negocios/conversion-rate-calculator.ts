import { defineTool } from "../define";

export const conversionRateCalculatorTool = defineTool({
  slug: "conversion-rate-calculator",
  category: "negocios",
  title: "Conversion Rate Calculator",
  description: "Conversion Rate Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["conversion-rate-calculator","negocios","ferramenta","pt-BR"],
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
