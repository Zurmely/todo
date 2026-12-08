import { defineTool } from "../define";

export const receiptGeneratorTool = defineTool({
  slug: "receipt-generator",
  category: "negocios",
  title: "Gerador de recibo",
  description: "Gerador de recibo: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["receipt-generator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: true,
  aliases: ["Receipt Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
