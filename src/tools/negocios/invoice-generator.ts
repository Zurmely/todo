import { defineTool } from "../define";

export const invoiceGeneratorTool = defineTool({
  slug: "invoice-generator",
  category: "negocios",
  title: "Gerador de fatura",
  description: "Gerador de fatura: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["invoice-generator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: true,
  aliases: ["Invoice Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
