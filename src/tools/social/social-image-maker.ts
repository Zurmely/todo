import { defineTool } from "../define";

export const socialImageMakerTool = defineTool({
  slug: "social-image-maker",
  category: "social",
  title: "Criador de imagem para redes sociais",
  title: null,
  description: "Componha imagem com texto e fundo para publicar em redes sociais.",,
  keywords: ["post","legenda","pt-BR"],,
  source: "jellykit",
  priority: "p0",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: true,
  aliases: ["Social Image Maker"],
  island: () => import("@/components/tools/ToolHost"),
});
