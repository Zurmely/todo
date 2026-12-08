import { defineTool } from "../define";

export const expenseReportTool = defineTool({
  slug: "expense-report",
  category: "negocios",
  title: "Expense Report",
  description: "Expense Report: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["expense-report","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Expense Report"],
  island: () => import("@/components/tools/ToolHost"),
});
