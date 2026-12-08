import { defineTool } from "../define";

export const randomHexGeneratorTool = defineTool({
  slug: "random-hex-generator",
  category: "seguranca",
  title: "Gerador hexadecimal aleatório",,
  description: "Produza bytes aleatórios em hexadecimal para tokens e salts.",,
  keywords: ["senha","hash","token","chave","metadados","pt-BR"],,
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
