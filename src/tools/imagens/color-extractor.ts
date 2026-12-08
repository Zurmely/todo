import { defineImagensTool } from "./define";

export const colorExtractor = defineImagensTool({
  slug: "color-extractor",
  title: "Color Extractor",
  description: "Color Extractor no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["color", "extractor"],
  aliases: ["color extractor"],
  kind: "palette",
  island: () => import("../../components/tools/imagens/ColorExtractor.tsx"),
});
