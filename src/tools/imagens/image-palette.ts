import { defineImagensTool } from "./define";

export const imagePalette = defineImagensTool({
  slug: "image-palette",
  title: "Image Palette",
  description: "Extraia cores dominantes para montar paletas de design.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["paleta","cores","extração","design"],
  aliases: ["image palette"],
  kind: "palette",
  island: () => import("../../components/tools/imagens/ImagePalette.tsx"),
});
