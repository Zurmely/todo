import { defineTool } from "../define";

export const screenRecorderTool = defineTool({
  slug: "screen-recorder",
  category: "midia",
  title: "Gravador de tela",,
  description: "Grave a tela ou uma janela e salve a captura em arquivo de vídeo.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Screen Recorder"],
  island: () => import("@/components/tools/ToolHost"),
});
