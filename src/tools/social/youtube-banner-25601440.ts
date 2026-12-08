import { defineTool } from "../define";

export const youtubeBanner25601440Tool = defineTool({
  slug: "youtube-banner-25601440",
  category: "social",
  title: "Banner YouTube 2560×1440",,
  description: "Prepare arte de canal 2560×1440 com área segura para desktop e mobile.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["YouTube Banner (2560×1440)"],
  island: () => import("@/components/tools/ToolHost"),
});
