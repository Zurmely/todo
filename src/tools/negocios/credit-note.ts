import { defineTool } from "../define";

export const creditNoteTool = defineTool({
  slug: "credit-note",
  category: "negocios",
  title: "Credit Note",
  description: "Credit Note: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["credit-note","negocios","ferramenta","pt-BR"],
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
