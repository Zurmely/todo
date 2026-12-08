import { defineTool } from "../define";

export const stereoMonoTool = defineTool({
  slug: "stereo-mono",
  category: "midia",
  title: "Stereo ↔ Mono",
  description: "Stereo ↔ Mono: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["stereo-mono","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Stereo ↔ Mono"],
  island: () => import("@/components/tools/ToolHost"),
});
