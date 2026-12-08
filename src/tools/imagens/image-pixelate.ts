import { defineImagensTool } from "./define";

export const imagePixelate = defineImagensTool({
  slug: "image-pixelate",
  title: "Image Pixelate",
  description: "Image Pixelate no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "pixelate"],
  aliases: ["image pixelate"],
  kind: "effect",
  effect: "pixelate",
  island: () => import("../../components/tools/imagens/ImagePixelate.tsx"),
});
