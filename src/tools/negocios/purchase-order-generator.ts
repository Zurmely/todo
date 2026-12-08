import { defineTool } from "../define";

export const purchaseOrderGeneratorTool = defineTool({
  slug: "purchase-order-generator",
  category: "negocios",
  title: "Purchase Order Generator",
  description: "Purchase Order Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["purchase-order-generator","negocios","ferramenta","pt-BR"],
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
