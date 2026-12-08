import { defineImagensTool } from "./define";

export const imageConvert = defineImagensTool({
  slug: "image-convert",
  title: "Conversor de imagens",
  description: "Escolha o formato de saída e exporte a imagem convertida.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["converter","formato","png","exportar"],
  aliases: ["conversor de imagens"],
  kind: "convert",
  island: () => import("../../components/tools/imagens/ImageConvert.tsx"),
});
