import { defineTool } from "../define";

export const pitchShifterTool = defineTool({
  slug: "pitch-shifter",
  category: "midia",
  title: "Alterar tom do áudio",,
  description: "Transponha o tom do áudio sem alterar necessariamente a duração.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Pitch Shifter"],
  island: () => import("@/components/tools/ToolHost"),
});
