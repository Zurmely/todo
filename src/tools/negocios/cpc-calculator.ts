import { defineTool } from "../define";

export const cpcCalculatorTool = defineTool({
  slug: "cpc-calculator",
  category: "negocios",
  title: "CPC Calculator",
  description: "CPC Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["cpc-calculator","negocios","ferramenta","pt-BR"],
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
