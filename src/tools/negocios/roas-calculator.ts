import { defineTool } from "../define";

export const roasCalculatorTool = defineTool({
  slug: "roas-calculator",
  category: "negocios",
  title: "ROAS Calculator",
  description: "ROAS Calculator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["roas-calculator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["ROAS Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});
