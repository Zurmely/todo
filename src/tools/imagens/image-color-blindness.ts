import { defineImagensTool } from "./define";

export const imageColorBlindness = defineImagensTool({
  slug: "image-color-blindness",
  title: "Image Color Blindness",
  description: "Image Color Blindness no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "color", "blindness"],
  aliases: ["image color blindness"],
  kind: "color-blindness",
  island: () => import("../../components/tools/imagens/ImageColorBlindness.tsx"),
});
