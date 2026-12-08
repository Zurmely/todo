import { defineTool } from "../define";

export const socialCharacterCounterTool = defineTool({
  slug: "social-character-counter",
  category: "social",
  title: "Social Character Counter",
  description: "Social Character Counter: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["social-character-counter","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Social Character Counter"],
  island: () => import("@/components/tools/ToolHost"),
});
