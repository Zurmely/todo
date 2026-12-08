import { defineTool } from "../define";

export const timesheetToInvoiceTool = defineTool({
  slug: "timesheet-to-invoice",
  category: "negocios",
  title: "Planilha de horas para fatura",,
  description: "Transforme horas registradas em fatura com taxa horária e totais.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Timesheet to Invoice"],
  island: () => import("@/components/tools/ToolHost"),
});
