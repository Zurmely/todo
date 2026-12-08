import { defineImagensTool } from "./define";

export const pixelArtMaker = defineImagensTool({
  slug: "pixel-art-maker",
  title: "Pixel Art Maker",
  description: "Pixel Art Maker no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["pixel", "art", "maker"],
  aliases: ["pixel art maker"],
  kind: "effect",
  effect: "pixelate",
  island: () => import("../../components/tools/imagens/PixelArtMaker.tsx"),
});
