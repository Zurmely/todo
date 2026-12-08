import { defineTool } from "../define";

export const proformaInvoiceTool = defineTool({
  slug: "proforma-invoice",
  category: "negocios",
  title: "Proforma Invoice",
  description: "Proforma Invoice: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["proforma-invoice","negocios","ferramenta","pt-BR"],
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
