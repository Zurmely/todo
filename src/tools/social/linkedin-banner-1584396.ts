import { defineTool } from "../define";

export const linkedinBanner1584396Tool = defineTool({
  slug: "linkedin-banner-1584396",
  category: "social",
  title: "Banner LinkedIn 1584×396",,
  description: "Monte banner 1584×396 para capa de perfil no LinkedIn.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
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
