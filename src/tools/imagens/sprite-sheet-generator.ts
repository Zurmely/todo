import { defineImagensTool } from "./define";

export const spriteSheetGenerator = defineImagensTool({
  slug: "sprite-sheet-generator",
  title: "Sprite Sheet Generator",
  description: "Sprite Sheet Generator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["sprite", "sheet", "generator"],
  aliases: ["sprite sheet generator"],
  kind: "contact-sheet",
  island: () => import("../../components/tools/imagens/SpriteSheetGenerator.tsx"),
});
