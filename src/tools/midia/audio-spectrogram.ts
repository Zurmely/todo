import { defineTool } from "../define";

export const audioSpectrogramTool = defineTool({
  slug: "audio-spectrogram",
  category: "midia",
  title: "Audio Spectrogram",
  description: "Audio Spectrogram: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["audio-spectrogram","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Spectrogram"],
  island: () => import("@/components/tools/ToolHost"),
});
