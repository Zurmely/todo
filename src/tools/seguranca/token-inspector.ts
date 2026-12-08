import { defineTool } from "../define";

export const tokenInspectorTool = defineTool({
  slug: "token-inspector",
  category: "seguranca",
  title: "Token Inspector",
  description: "Token Inspector: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["token-inspector","seguranca","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Token Inspector"],
  island: () => import("@/components/tools/ToolHost"),
});
