import { defineTool } from "../define";

export const xTwitterHeader1500500Tool = defineTool({
  slug: "x-twitter-header-1500500",
  category: "social",
  title: "Capa X / Twitter 1500×500",,
  description: "Ajuste capa 1500×500 para perfil no X (Twitter).",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["X / Twitter Header (1500×500)"],
  island: () => import("@/components/tools/ToolHost"),
});
