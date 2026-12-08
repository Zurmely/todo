import { defineTool } from "../define";

export const passphraseGeneratorTool = defineTool({
  slug: "passphrase-generator",
  category: "seguranca",
  title: "Gerador de frase-senha",,
  description: "Gere frases-senha longas com palavras aleatórias fáceis de memorizar.",,
  keywords: ["hash","token","chave","metadados","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Passphrase Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
