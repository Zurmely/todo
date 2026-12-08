import { defineTool } from "../define";

export const socialCharacterCounterTool = defineTool({
  slug: "social-character-counter",
  category: "social",
  title: "Contador de caracteres",,
  description: "Conte caracteres, palavras e linhas para respeitar limites de cada rede.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Social Character Counter"],
  island: () => import("@/components/tools/ToolHost"),
});
