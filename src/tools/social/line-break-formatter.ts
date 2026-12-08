import { defineTool } from "../define";

export const lineBreakFormatterTool = defineTool({
  slug: "line-break-formatter",
  category: "social",
  title: "Formatar quebras de linha",,
  description: "Force quebras de linha em textos para plataformas que colapsam parágrafos.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Line Break Formatter"],
  island: () => import("@/components/tools/ToolHost"),
});
