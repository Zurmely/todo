import { defineTool } from "../define";

export const binauralBeatsTool = defineTool({
  slug: "binaural-beats",
  category: "midia",
  title: "Batidas binaurais",,
  description: "Gere tons binaurais com frequências configuráveis para testes de áudio.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Binaural Beats"],
  island: () => import("@/components/tools/ToolHost"),
});
