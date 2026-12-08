import { defineTool } from "../define";

export const binauralBeatsTool = defineTool({
  slug: "binaural-beats",
  category: "midia",
  title: "Binaural Beats",
  description: "Binaural Beats: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["binaural-beats","midia","ferramenta","pt-BR"],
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
