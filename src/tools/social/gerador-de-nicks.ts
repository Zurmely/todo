import { defineTool } from "../define";

export const geradorDeNicksTool = defineTool({
  slug: "gerador-de-nicks",
  category: "social",
  title: "Gerador de nicks",
  title: null,
  description: "Sugira apelidos e nicks para jogos, fóruns e perfis online.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
  source: "4devs",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Gerador de nicks"],
  island: () => import("@/components/tools/ToolHost"),
});
