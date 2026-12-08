import { defineTool } from "../define";

export const dtmfToneGeneratorTool = defineTool({
  slug: "dtmf-tone-generator",
  category: "midia",
  title: "DTMF Tone Generator",
  description: "DTMF Tone Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["dtmf-tone-generator","midia","ferramenta","pt-BR"],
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
