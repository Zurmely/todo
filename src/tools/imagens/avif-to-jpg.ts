import { defineImagensTool } from "./define";

export const avifToJpg = defineImagensTool({
  slug: "avif-to-jpg",
  title: "AVIF para JPG",
  description: "Exporta imagens AVIF no formato JPG preservando qualidade visual.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["avif para jpg"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/AvifToJpg.tsx"),
});
