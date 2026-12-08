import { defineTool } from "../define";

export const randomBase64KeyGeneratorTool = defineTool({
  slug: "random-base64-key-generator",
  category: "seguranca",
  title: "Random Base64 / Key Generator",
  description: "Random Base64 / Key Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["random-base64-key-generator","seguranca","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Random Base64 / Key Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
