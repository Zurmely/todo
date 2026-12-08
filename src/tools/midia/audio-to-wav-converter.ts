import { defineTool } from "../define";

export const audioToWavConverterTool = defineTool({
  slug: "audio-to-wav-converter",
  category: "midia",
  title: "Audio to WAV Converter",
  description: "Audio to WAV Converter: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["audio-to-wav-converter","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio to WAV Converter"],
  island: () => import("@/components/tools/ToolHost"),
});
