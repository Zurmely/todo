import { defineImagensTool } from "./define";

export const gifToPng = defineImagensTool({
  slug: "gif-to-png",
  title: "Gif To Png",
  description: "Converte entre formatos de imagem comuns.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["gif to png"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/GifToPng.tsx"),
});
