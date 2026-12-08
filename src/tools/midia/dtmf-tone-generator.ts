import { defineTool } from "../define";

export const dtmfToneGeneratorTool = defineTool({
  slug: "dtmf-tone-generator",
  category: "midia",
  title: "Gerador de tons DTMF",,
  description: "Gere tons DTMF para testes de telefonia e URA.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["DTMF Tone Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
