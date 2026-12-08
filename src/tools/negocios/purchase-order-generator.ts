import { defineTool } from "../define";

export const purchaseOrderGeneratorTool = defineTool({
  slug: "purchase-order-generator",
  category: "negocios",
  title: "Gerador de ordem de compra",,
  description: "Crie ordem de compra com fornecedor, itens e condições.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Purchase Order Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
