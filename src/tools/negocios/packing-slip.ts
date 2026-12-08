import { defineTool } from "../define";

export const packingSlipTool = defineTool({
  slug: "packing-slip",
  category: "negocios",
  title: "Romaneio de envio",,
  description: "Liste produtos do envio em romaneio para conferência e entrega.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Packing Slip"],
  island: () => import("@/components/tools/ToolHost"),
});
