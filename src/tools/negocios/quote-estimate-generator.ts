import { defineTool } from "../define";

export const quoteEstimateGeneratorTool = defineTool({
  slug: "quote-estimate-generator",
  category: "negocios",
  title: "Quote / Estimate Generator",
  description: "Quote / Estimate Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["quote-estimate-generator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Quote / Estimate Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
