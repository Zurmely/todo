import { defineImagensTool } from "./define";

export const imageToAscii = defineImagensTool({
  slug: "image-to-ascii",
  title: "Image To Ascii",
  description: "Transforme a foto em arte ASCII ajustando largura em caracteres.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image to ascii"],
  kind: "ascii",
  island: () => import("../../components/tools/imagens/ImageToAscii.tsx"),
});
