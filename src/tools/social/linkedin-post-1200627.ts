import { defineTool } from "../define";

export const linkedinPost1200627Tool = defineTool({
  slug: "linkedin-post-1200627",
  category: "social",
  title: "Post LinkedIn 1200×627",,
  description: "Prepare imagem 1200×627 otimizada para posts no LinkedIn.",,
  keywords: ["redes","legenda","imagem","pt-BR"],,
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
