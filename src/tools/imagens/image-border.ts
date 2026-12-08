import { defineImagensTool } from "./define";

export const imageBorder = defineImagensTool({
  slug: "image-border",
  title: "Image Border",
  description: "Adicione moldura colorida com espessura configurável.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image border"],
  kind: "border",
  island: () => import("../../components/tools/imagens/ImageBorder.tsx"),
});
