import { defineImagensTool } from "./define";

export const imageFlip = defineImagensTool({
  slug: "image-flip",
  title: "Espelhar imagem",
  description: "Espelhe horizontal ou verticalmente para corrigir orientação.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["editar","exportar","foto"],
  aliases: ["espelhar imagem"],
  kind: "flip",
  island: () => import("../../components/tools/imagens/ImageFlip.tsx"),
});
