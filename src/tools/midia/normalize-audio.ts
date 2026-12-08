import { defineTool } from "../define";

export const normalizeAudioTool = defineTool({
  slug: "normalize-audio",
  category: "midia",
  title: "Normalizar áudio",,
  description: "Nivela picos de volume para deixar o áudio mais uniforme.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Normalize Audio"],
  island: () => import("@/components/tools/ToolHost"),
});
