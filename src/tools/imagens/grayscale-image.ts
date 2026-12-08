import { defineImagensTool } from "./define";

export const grayscaleImage = defineImagensTool({
  slug: "grayscale-image",
  title: "Grayscale Image",
  description: "Converte para tons de cinza preservando luminância.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["grayscale image"],
  kind: "effect",
  effect: "grayscale",
  island: () => import("../../components/tools/imagens/GrayscaleImage.tsx"),
});
