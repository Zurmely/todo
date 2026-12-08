import { defineTool } from "../define";

export const removeAudioFromVideoTool = defineTool({
  slug: "remove-audio-from-video",
  category: "midia",
  title: "Remove Audio from Video",
  description: "Remove Audio from Video: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["remove-audio-from-video","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Remove Audio from Video"],
  island: () => import("@/components/tools/ToolHost"),
});
