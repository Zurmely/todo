import { defineImagensTool } from "./define";

export const pixelArtMaker = defineImagensTool({
  slug: "pixel-art-maker",
  title: "Pixel Art Maker",
  description: "Pixeliza para anonimizar ou estilo retro.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["pixel art maker"],
  kind: "effect",
  effect: "pixelate",
  island: () => import("../../components/tools/imagens/PixelArtMaker.tsx"),
});
