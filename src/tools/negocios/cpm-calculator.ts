import { defineTool } from "../define";

export const cpmCalculatorTool = defineTool({
  slug: "cpm-calculator",
  category: "negocios",
  title: "CPM Calculator",
  description: "CPM Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["cpm-calculator","negocios","ferramenta","pt-BR"],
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
