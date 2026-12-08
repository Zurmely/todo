import { defineImagensTool } from "./define";

export const imageResize = defineImagensTool({
  slug: "image-resize",
  title: "Redimensionar imagem",
  description: "Altere largura e altura mantendo proporção ou com dimensões fixas.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["pixels","proporção","largura"],
  aliases: ["redimensionar imagem"],
  kind: "resize",
  island: () => import("../../components/tools/imagens/ImageResize.tsx"),
});
