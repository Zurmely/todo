import { defineImagensTool } from "./define";

export const spriteSheetGenerator = defineImagensTool({
  slug: "sprite-sheet-generator",
  title: "Sprite Sheet Generator",
  description: "Monte folhas de sprites a partir de grades de imagens.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["sprite", "sheet", "imagem"],
  aliases: ["sprite sheet generator"],
  kind: "contact-sheet",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});