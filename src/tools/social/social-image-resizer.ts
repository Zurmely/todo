import { defineTool } from "../define";

export const socialImageResizerTool = defineTool({
  slug: "social-image-resizer",
  category: "social",
  title: "Redimensionar imagem social",,
  description: "Redimensione imagens para os formatos mais usados em redes.",,
  keywords: ["redes","post","legenda","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Social Image Resizer"],
  island: () => import("@/components/tools/ToolHost"),
});
