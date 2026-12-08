import { defineTool } from "../define";

export const receiptGeneratorTool = defineTool({
  slug: "receipt-generator",
  category: "negocios",
  title: "Gerador de recibo",
  title: null,
  description: "Emita recibo simples com valor, pagador e descrição do serviço.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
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
