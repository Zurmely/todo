import { defineTool } from "../define";

export const linkedinBanner1584396Tool = defineTool({
  slug: "linkedin-banner-1584396",
  category: "social",
  title: "LinkedIn Banner (1584×396)",
  description: "LinkedIn Banner (1584×396): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["linkedin-banner-1584396","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["LinkedIn Banner (1584×396)"],
  island: () => import("@/components/tools/ToolHost"),
});
