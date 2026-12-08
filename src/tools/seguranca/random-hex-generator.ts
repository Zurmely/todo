import { defineTool } from "../define";

export const randomHexGeneratorTool = defineTool({
  slug: "random-hex-generator",
  category: "seguranca",
  title: "Random Hex Generator",
  description: "Random Hex Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["random-hex-generator","seguranca","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Random Hex Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
