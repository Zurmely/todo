import { defineImagensTool } from "./define";

export const avifToPng = defineImagensTool({
  slug: "avif-to-png",
  title: "AVIF para PNG",
  description: "Exporta imagens AVIF no formato PNG preservando qualidade visual.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["avif para png"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/AvifToPng.tsx"),
});
