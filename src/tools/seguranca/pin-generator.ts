import { defineTool } from "../define";

export const pinGeneratorTool = defineTool({
  slug: "pin-generator",
  category: "seguranca",
  title: "Gerador de PIN",,
  description: "Sorteie PIN numérico com quantidade de dígitos definida por você.",,
  keywords: ["senha","hash","token","chave","metadados","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["PIN Generator"],
  island: () => import("@/components/tools/ToolHost"),
});
