import { defineTool } from "../define";

export const passphraseGeneratorTool = defineTool({
  slug: "passphrase-generator",
  category: "seguranca",
  title: "Passphrase Generator",
  description: "Passphrase Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["passphrase-generator","seguranca","ferramenta","pt-BR"],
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
