import { defineImagensTool } from "./define";

export const grayscaleImage = defineImagensTool({
  slug: "grayscale-image",
  title: "Grayscale Image",
  description: "Grayscale Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["grayscale", "image"],
  aliases: ["grayscale image"],
  kind: "effect",
  effect: "grayscale",
  island: () => import("../../components/tools/imagens/GrayscaleImage.tsx"),
});
