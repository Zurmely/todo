import { defineImagensTool } from "./define";

export const colorizeImage = defineImagensTool({
  slug: "colorize-image",
  title: "Colorize Image",
  description: "Colorize Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["colorize", "image"],
  aliases: ["colorize image"],
  kind: "effect",
  effect: "colorize",
  island: () => import("../../components/tools/imagens/ColorizeImage.tsx"),
});
