import { defineImagensTool } from "./define";

export const spriteSheetGenerator = defineImagensTool({
  slug: "sprite-sheet-generator",
  title: "Sprite Sheet Generator",
  description: "Gera folha de sprites alinhada para jogos e animação.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["sprite sheet generator"],
  kind: "contact-sheet",
  island: () => import("../../components/tools/imagens/SpriteSheetGenerator.tsx"),
});
