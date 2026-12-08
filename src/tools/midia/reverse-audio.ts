import { defineTool } from "../define";

export const reverseAudioTool = defineTool({
  slug: "reverse-audio",
  category: "midia",
  title: "Reverter áudio",,
  description: "Inverta a ordem de reprodução do áudio para efeitos ou análise.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Reverse Audio"],
  island: () => import("@/components/tools/ToolHost"),
});
