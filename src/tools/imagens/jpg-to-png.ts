import { defineImagensTool } from "./define";

export const jpgToPng = defineImagensTool({
  slug: "jpg-to-png",
  title: "JPG para PNG",
  description: "Exporta imagens JPG no formato PNG preservando qualidade visual.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["jpg para png"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/JpgToPng.tsx"),
});
