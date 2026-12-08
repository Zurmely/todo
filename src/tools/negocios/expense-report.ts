import { defineTool } from "../define";

export const expenseReportTool = defineTool({
  slug: "expense-report",
  category: "negocios",
  title: "Relatório de despesas",,
  description: "Organize despesas por período e categoria em relatório exportável.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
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
