import { defineImagensTool } from "./define";

export const colorizeImage = defineImagensTool({
  slug: "colorize-image",
  title: "Colorize Image",
  description: "Tinta a imagem com cor dominante escolhida.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["colorize image"],
  kind: "effect",
  effect: "colorize",
  island: () => import("../../components/tools/imagens/ColorizeImage.tsx"),
});
