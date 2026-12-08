import { defineImagensTool } from "./define";

export const imageColorBlindness = defineImagensTool({
  slug: "image-color-blindness",
  title: "Image Color Blindness",
  description: "Simule daltonismo para revisar contraste acessível.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image color blindness"],
  kind: "color-blindness",
  island: () => import("../../components/tools/imagens/ImageColorBlindness.tsx"),
});
