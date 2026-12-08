import { defineImagensTool } from "./define";

export const posterizeImage = defineImagensTool({
  slug: "posterize-image",
  title: "Posterize Image",
  description: "Posterize Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["posterize", "image"],
  aliases: ["posterize image"],
  kind: "effect",
  effect: "posterize",
  island: () => import("../../components/tools/imagens/PosterizeImage.tsx"),
});
