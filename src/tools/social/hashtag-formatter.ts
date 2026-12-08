import { defineTool } from "../define";

export const hashtagFormatterTool = defineTool({
  slug: "hashtag-formatter",
  category: "social",
  title: "Formatar hashtags",,
  description: "Padronize listas de hashtags com espaços, vírgulas ou quebras de linha.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Hashtag Formatter"],
  island: () => import("@/components/tools/ToolHost"),
});
