import { defineImagensTool } from "./define";

export const webpToPng = defineImagensTool({
  slug: "webp-to-png",
  title: "WebP para PNG",
  description: "Exporta imagens WebP no formato PNG preservando qualidade visual.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["webp para png"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/WebpToPng.tsx"),
});
