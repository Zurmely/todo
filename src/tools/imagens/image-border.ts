import { defineImagensTool } from "./define";

export const imageBorder = defineImagensTool({
  slug: "image-border",
  title: "Image Border",
  description: "Image Border no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "border"],
  aliases: ["image border"],
  kind: "border",
  island: () => import("../../components/tools/imagens/ImageBorder.tsx"),
});
