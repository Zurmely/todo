import { defineTool } from "../define";

export const instagramPost10801080Tool = defineTool({
  slug: "instagram-post-10801080",
  category: "social",
  title: "Instagram Post (1080×1080)",
  description: "Instagram Post (1080×1080): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["instagram-post-10801080","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Instagram Post (1080×1080)"],
  island: () => import("@/components/tools/ToolHost"),
});
