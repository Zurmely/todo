import { defineImagensTool } from "./define";

export const imageCompare = defineImagensTool({
  slug: "image-compare",
  title: "Image Compare",
  description: "Image Compare no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "compare"],
  aliases: ["image compare"],
  kind: "compare",
  island: () => import("../../components/tools/imagens/ImageCompare.tsx"),
});
