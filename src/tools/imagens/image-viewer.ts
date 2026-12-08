import { defineImagensTool } from "./define";

export const imageViewer = defineImagensTool({
  slug: "image-viewer",
  title: "Image Viewer",
  description: "Image Viewer no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "viewer"],
  aliases: ["image viewer"],
  kind: "viewer",
  island: () => import("../../components/tools/imagens/ImageViewer.tsx"),
});
