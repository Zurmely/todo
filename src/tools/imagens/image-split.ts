import { defineImagensTool } from "./define";

export const imageSplit = defineImagensTool({
  slug: "image-split",
  title: "Image Split",
  description: "Divida a imagem em grades ou fatias para sprites e tiles.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image split"],
  kind: "split",
  island: () => import("../../components/tools/imagens/ImageSplit.tsx"),
});
