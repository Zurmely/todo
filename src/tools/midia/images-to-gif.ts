import { defineTool } from "../define";

export const imagesToGifTool = defineTool({
  slug: "images-to-gif",
  category: "midia",
  title: "Images to GIF",
  description: "Images to GIF: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["images-to-gif","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Images to GIF"],
  island: () => import("@/components/tools/ToolHost"),
});
