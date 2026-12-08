import { defineTool } from "../define";

export const instagramStory10801920Tool = defineTool({
  slug: "instagram-story-10801920",
  category: "social",
  title: "Instagram Story (1080×1920)",
  description: "Instagram Story (1080×1920): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["instagram-story-10801920","social","ferramenta","pt-BR"],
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
