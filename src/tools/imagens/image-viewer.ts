import { defineImagensTool } from "./define";

export const imageViewer = defineImagensTool({
  slug: "image-viewer",
  title: "Image Viewer",
  description: "Abra e amplie imagens com zoom e fundo configurável.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image viewer"],
  kind: "viewer",
  island: () => import("../../components/tools/imagens/ImageViewer.tsx"),
});
