import { defineImagensTool } from "./define";

export const imageCombine = defineImagensTool({
  slug: "image-combine",
  title: "Image Combine",
  description: "Una imagens lado a lado ou empilhadas em um único arquivo.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image combine"],
  kind: "combine",
  island: () => import("../../components/tools/imagens/ImageCombine.tsx"),
});
