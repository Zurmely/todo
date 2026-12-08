import { defineTool } from "../define";

export const normalizeAudioTool = defineTool({
  slug: "normalize-audio",
  category: "midia",
  title: "Normalize Audio",
  description: "Normalize Audio: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["normalize-audio","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Normalize Audio"],
  island: () => import("@/components/tools/ToolHost"),
});
