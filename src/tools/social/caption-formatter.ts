import { defineTool } from "../define";

export const captionFormatterTool = defineTool({
  slug: "caption-formatter",
  category: "social",
  title: "Formatar legenda",,
  description: "Ajuste legendas para redes sociais com quebras e espaçamento legíveis.",,
  keywords: ["redes","post","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Caption Formatter"],
  island: () => import("@/components/tools/ToolHost"),
});
