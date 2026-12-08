import { defineTool } from "../define";

export const extractAudioFromVideoTool = defineTool({
  slug: "extract-audio-from-video",
  category: "midia",
  title: "Extract Audio from Video",
  description: "Extract Audio from Video: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["extract-audio-from-video","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Extract Audio from Video"],
  island: () => import("@/components/tools/ToolHost"),
});
