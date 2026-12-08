import { defineTool } from "../define";

export const instagramPost10801080Tool = defineTool({
  slug: "instagram-post-10801080",
  category: "social",
  title: "Post Instagram 1080×1080",,
  description: "Encaixe arte no quadrado 1080×1080 recomendado para feed do Instagram.",,
  keywords: ["redes","legenda","imagem","pt-BR"],,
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
