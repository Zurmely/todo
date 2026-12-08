import { defineTool } from "../define";

export const youtubeBanner25601440Tool = defineTool({
  slug: "youtube-banner-25601440",
  category: "social",
  title: "YouTube Banner (2560×1440)",
  description: "YouTube Banner (2560×1440): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["youtube-banner-25601440","social","ferramenta","pt-BR"],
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
