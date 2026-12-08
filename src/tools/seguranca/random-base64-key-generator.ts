import { defineTool } from "../define";

export const randomBase64KeyGeneratorTool = defineTool({
  slug: "random-base64-key-generator",
  category: "seguranca",
  title: "Gerador de chave Base64",,
  description: "Gere chaves aleatórias em Base64 para APIs e segredos de teste.",,
  keywords: ["senha","hash","token","metadados","pt-BR"],,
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
