import { defineTool } from "../define";

export const audioToWavConverterTool = defineTool({
  slug: "audio-to-wav-converter",
  category: "midia",
  title: "Converter áudio para WAV",,
  description: "Converta áudio gravado ou importado para WAV com parâmetros de saída.",,
  keywords: ["vídeo","editar","exportar","pt-BR"],,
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
