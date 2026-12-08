import { defineImagensTool } from "./define";

export const imageResize = defineImagensTool({
  slug: "image-resize",
  title: "Redimensionar imagem",
  description: "Redimensionar imagem no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "resize"],
  aliases: ["redimensionar imagem"],
  kind: "resize",
  island: () => import("../../components/tools/imagens/ImageResize.tsx"),
});
