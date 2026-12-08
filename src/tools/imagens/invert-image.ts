import { defineImagensTool } from "./define";

export const invertImage = defineImagensTool({
  slug: "invert-image",
  title: "Invert Image",
  description: "Invert Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["invert", "image"],
  aliases: ["invert image"],
  kind: "effect",
  effect: "invert",
  island: () => import("../../components/tools/imagens/InvertImage.tsx"),
});
