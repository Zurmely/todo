import { defineTool } from "../define";

export const xTwitterPostImage1600900Tool = defineTool({
  slug: "x-twitter-post-image-1600900",
  category: "social",
  title: "X / Twitter Post Image (1600×900)",
  description: "X / Twitter Post Image (1600×900): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["x-twitter-post-image-1600900","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["X / Twitter Post Image (1600×900)"],
  island: () => import("@/components/tools/ToolHost"),
});
