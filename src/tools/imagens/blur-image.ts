import { defineImagensTool } from "./define";

export const blurImage = defineImagensTool({
  slug: "blur-image",
  title: "Blur Image",
  description: "Aplica desfoque gaussiano controlável na imagem inteira.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["blur image"],
  kind: "effect",
  effect: "blur",
  island: () => import("../../components/tools/imagens/BlurImage.tsx"),
});
