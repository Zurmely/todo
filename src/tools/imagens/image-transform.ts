import { defineImagensTool } from "./define";

export const imageTransform = defineImagensTool({
  slug: "image-transform",
  title: "Image Transform",
  description: "Ajuste matiz, saturação, brilho e correção gama.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image transform"],
  kind: "transform",
  island: () => import("../../components/tools/imagens/ImageTransform.tsx"),
});
