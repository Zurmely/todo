import { defineImagensTool } from "./define";

export const imageDimensions = defineImagensTool({
  slug: "image-dimensions",
  title: "Image Dimensions",
  description: "Image Dimensions no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "dimensions"],
  aliases: ["image dimensions"],
  kind: "dimensions",
  island: () => import("../../components/tools/imagens/ImageDimensions.tsx"),
});
