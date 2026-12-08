import { defineTool } from "../define";

export const audioTrimmerTool = defineTool({
  slug: "audio-trimmer",
  category: "midia",
  title: "Cortar áudio",,
  description: "Recorte início e fim de um áudio e baixe só o trecho necessário.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Trimmer"],
  island: () => import("@/components/tools/ToolHost"),
});
