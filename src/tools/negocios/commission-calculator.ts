import { defineTool } from "../define";

export const commissionCalculatorTool = defineTool({
  slug: "commission-calculator",
  category: "negocios",
  title: "Commission Calculator",
  description: "Commission Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["commission-calculator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Commission Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
