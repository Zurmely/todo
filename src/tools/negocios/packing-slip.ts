import { defineTool } from "../define";

export const packingSlipTool = defineTool({
  slug: "packing-slip",
  category: "negocios",
  title: "Packing Slip",
  description: "Packing Slip: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["packing-slip","negocios","ferramenta","pt-BR"],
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
