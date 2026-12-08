import { defineImagensTool } from "./define";

export const pngToJpg = defineImagensTool({
  slug: "png-to-jpg",
  title: "PNG para JPG",
  description: "Exporta imagens PNG no formato JPG preservando qualidade visual.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["png para jpg"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/PngToJpg.tsx"),
});
