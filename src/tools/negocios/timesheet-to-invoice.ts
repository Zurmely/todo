import { defineTool } from "../define";

export const timesheetToInvoiceTool = defineTool({
  slug: "timesheet-to-invoice",
  category: "negocios",
  title: "Timesheet to Invoice",
  description: "Timesheet to Invoice: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["timesheet-to-invoice","negocios","ferramenta","pt-BR"],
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
