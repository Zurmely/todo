import { defineImagensTool } from "./define";

export const webpToJpg = defineImagensTool({
  slug: "webp-to-jpg",
  title: "WebP para JPG",
  description: "Exporta imagens WebP no formato JPG preservando qualidade visual.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["webp para jpg"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/WebpToJpg.tsx"),
});
