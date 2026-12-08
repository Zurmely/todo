import { defineImagensTool } from "./define";

export const imagePalette = defineImagensTool({
  slug: "image-palette",
  title: "Image Palette",
  description: "Image Palette no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "palette"],
  aliases: ["image palette"],
  kind: "palette",
  island: () => import("../../components/tools/imagens/ImagePalette.tsx"),
});
