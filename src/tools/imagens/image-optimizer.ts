import { defineImagensTool } from "./define";

export const imageOptimizer = defineImagensTool({
  slug: "image-optimizer",
  title: "Image Optimizer",
  description: "Combine compressão e formato ideal para web.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image optimizer"],
  kind: "optimizer",
  island: () => import("../../components/tools/imagens/ImageOptimizer.tsx"),
});
