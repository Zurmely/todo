import { defineTool } from "../define";

export const removeSilenceTool = defineTool({
  slug: "remove-silence",
  category: "midia",
  title: "Remove Silence",
  description: "Remove Silence: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["remove-silence","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Remove Silence"],
  island: () => import("@/components/tools/ToolHost"),
});
