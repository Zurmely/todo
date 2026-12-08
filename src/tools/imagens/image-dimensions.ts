import { defineImagensTool } from "./define";

export const imageDimensions = defineImagensTool({
  slug: "image-dimensions",
  title: "Image Dimensions",
  description: "Calcula pixels, DPI e tamanho físico para impressão.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image dimensions"],
  kind: "dimensions",
  island: () => import("../../components/tools/imagens/ImageDimensions.tsx"),
});
