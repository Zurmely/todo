import { defineImagensTool } from "./define";

export const jpgToWebp = defineImagensTool({
  slug: "jpg-to-webp",
  title: "JPG para WebP",
  description: "Exporta imagens JPG no formato WebP preservando qualidade visual.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["jpg para webp"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/JpgToWebp.tsx"),
});
