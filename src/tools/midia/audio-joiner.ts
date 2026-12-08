import { defineTool } from "../define";

export const audioJoinerTool = defineTool({
  slug: "audio-joiner",
  category: "midia",
  title: "Unir áudios",,
  description: "Una vários trechos de áudio em uma única faixa na ordem escolhida.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Joiner"],
  island: () => import("@/components/tools/ToolHost"),
});
