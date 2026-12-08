import { defineTool } from "../define";

export const audioInspectorTool = defineTool({
  slug: "audio-inspector",
  category: "midia",
  title: "Inspetor de áudio",,
  description: "Veja duração, canais e metadados básicos do áudio selecionado.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Audio Inspector"],
  island: () => import("@/components/tools/ToolHost"),
});
