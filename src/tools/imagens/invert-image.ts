import { defineImagensTool } from "./define";

export const invertImage = defineImagensTool({
  slug: "invert-image",
  title: "Invert Image",
  description: "Inverte cores para efeito negativo.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["invert image"],
  kind: "effect",
  effect: "invert",
  island: () => import("../../components/tools/imagens/InvertImage.tsx"),
});
