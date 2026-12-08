import { defineImagensTool } from "./define";

export const imageConvert = defineImagensTool({
  slug: "image-convert",
  title: "Conversor de imagens",
  description: "Conversor de imagens no navegador. Nada é enviado a um servidor.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["image", "convert"],
  aliases: ["conversor de imagens"],
  kind: "convert",
  island: () => import("../../components/tools/imagens/ImageConvert.tsx"),
});
