import { defineImagensTool } from "./define";

export const pngToWebp = defineImagensTool({
  slug: "png-to-webp",
  title: "PNG para WebP",
  description: "Exporta imagens PNG no formato WebP preservando qualidade visual.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["png para webp"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/PngToWebp.tsx"),
});
