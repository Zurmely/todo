import { defineTool } from "../define";

export const reverseAudioTool = defineTool({
  slug: "reverse-audio",
  category: "midia",
  title: "Reverse Audio",
  description: "Reverse Audio: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["reverse-audio","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Reverse Audio"],
  island: () => import("@/components/tools/ToolHost"),
});
