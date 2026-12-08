import { defineTool } from "../define";

export const invoiceGeneratorTool = defineTool({
  slug: "invoice-generator",
  category: "negocios",
  title: "Gerador de fatura",
  title: null,
  description: "Emita fatura com itens, impostos e totais e baixe o documento.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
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
