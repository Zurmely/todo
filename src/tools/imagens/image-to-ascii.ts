import { defineImagensTool } from "./define";

export const imageToAscii = defineImagensTool({
  slug: "image-to-ascii",
  title: "Image To Ascii",
  description: "Image To Ascii no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "to", "ascii"],
  aliases: ["image to ascii"],
  kind: "ascii",
  island: () => import("../../components/tools/imagens/ImageToAscii.tsx"),
});
