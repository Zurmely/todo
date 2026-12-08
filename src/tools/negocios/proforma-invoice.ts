import { defineTool } from "../define";

export const proformaInvoiceTool = defineTool({
  slug: "proforma-invoice",
  category: "negocios",
  title: "Fatura proforma",,
  description: "Gere fatura proforma para cotações e processos aduaneiros.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Proforma Invoice"],
  island: () => import("@/components/tools/ToolHost"),
});
