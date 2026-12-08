import { defineImagensTool } from "./define";

export const imageCombine = defineImagensTool({
  slug: "image-combine",
  title: "Image Combine",
  description: "Image Combine no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "combine"],
  aliases: ["image combine"],
  kind: "combine",
  island: () => import("../../components/tools/imagens/ImageCombine.tsx"),
});
