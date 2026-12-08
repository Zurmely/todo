import { defineImagensTool } from "./define";

export const colorExtractor = defineImagensTool({
  slug: "color-extractor",
  title: "Color Extractor",
  description: "Extraia cores dominantes para montar paletas de design.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["paleta","cores","extração","design"],
  aliases: ["color extractor"],
  kind: "palette",
  island: () => import("../../components/tools/imagens/ColorExtractor.tsx"),
});
