import { defineTool } from "../define";

export const creditNoteTool = defineTool({
  slug: "credit-note",
  category: "negocios",
  title: "Nota de crédito",,
  description: "Monte nota de crédito com itens e totais e exporte para impressão.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Credit Note"],
  island: () => import("@/components/tools/ToolHost"),
});
