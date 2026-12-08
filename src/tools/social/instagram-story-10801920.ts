import { defineTool } from "../define";

export const instagramStory10801920Tool = defineTool({
  slug: "instagram-story-10801920",
  category: "social",
  title: "Story Instagram 1080×1920",,
  description: "Dimensione criativos para story 1080×1920 em tela cheia vertical.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Instagram Story (1080×1920)"],
  island: () => import("@/components/tools/ToolHost"),
});
