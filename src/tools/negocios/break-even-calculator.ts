import { defineTool } from "../define";

export const breakEvenCalculatorTool = defineTool({
  slug: "break-even-calculator",
  category: "negocios",
  title: "Break-even Calculator",
  description: "Break-even Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["break-even-calculator","negocios","ferramenta","pt-BR"],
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
