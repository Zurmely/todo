import { defineTool } from "../define";

export const linkedinPost1200627Tool = defineTool({
  slug: "linkedin-post-1200627",
  category: "social",
  title: "LinkedIn Post (1200×627)",
  description: "LinkedIn Post (1200×627): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["linkedin-post-1200627","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["LinkedIn Post (1200×627)"],
  island: () => import("@/components/tools/ToolHost"),
});
