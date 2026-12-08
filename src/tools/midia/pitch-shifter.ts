import { defineTool } from "../define";

export const pitchShifterTool = defineTool({
  slug: "pitch-shifter",
  category: "midia",
  title: "Pitch Shifter",
  description: "Pitch Shifter: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["pitch-shifter","midia","ferramenta","pt-BR"],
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
