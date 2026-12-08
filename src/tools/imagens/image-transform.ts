import { defineImagensTool } from "./define";

export const imageTransform = defineImagensTool({
  slug: "image-transform",
  title: "Image Transform",
  description: "Image Transform no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "transform"],
  aliases: ["image transform"],
  kind: "transform",
  island: () => import("../../components/tools/imagens/ImageTransform.tsx"),
});
