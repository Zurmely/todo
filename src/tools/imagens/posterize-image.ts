import { defineImagensTool } from "./define";

export const posterizeImage = defineImagensTool({
  slug: "posterize-image",
  title: "Posterize Image",
  description: "Reduz níveis de cor para visual gráfico.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["posterize image"],
  kind: "effect",
  effect: "posterize",
  island: () => import("../../components/tools/imagens/PosterizeImage.tsx"),
});
