import { defineTool } from "../define";

export const threadSplitterTool = defineTool({
  slug: "thread-splitter",
  category: "social",
  title: "Dividir thread",,
  description: "Divida texto longo em sequência de posts numerados para threads.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Thread Splitter"],
  island: () => import("@/components/tools/ToolHost"),
});
