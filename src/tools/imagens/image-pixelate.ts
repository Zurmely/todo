import { defineImagensTool } from "./define";

export const imagePixelate = defineImagensTool({
  slug: "image-pixelate",
  title: "Image Pixelate",
  description: "Pixeliza para anonimizar ou estilo retro.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image pixelate"],
  kind: "effect",
  effect: "pixelate",
  island: () => import("../../components/tools/imagens/ImagePixelate.tsx"),
});
