import { defineTool } from "../define";

export const voiceRecorderTool = defineTool({
  slug: "voice-recorder",
  category: "midia",
  title: "Voice Recorder",
  description: "Voice Recorder: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["voice-recorder","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Voice Recorder"],
  island: () => import("@/components/tools/ToolHost"),
});
