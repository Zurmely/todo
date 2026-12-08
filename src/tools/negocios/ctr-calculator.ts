import { defineTool } from "../define";

export const ctrCalculatorTool = defineTool({
  slug: "ctr-calculator",
  category: "negocios",
  title: "CTR Calculator",
  description: "CTR Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["ctr-calculator","negocios","ferramenta","pt-BR"],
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
