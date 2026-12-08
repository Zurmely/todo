import { defineImagensTool } from "./define";

export const imageCompress = defineImagensTool({
  slug: "image-compress",
  title: "Compressor de imagens",
  description: "Compressor de imagens no navegador. Nada é enviado a um servidor.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["image", "compress"],
  aliases: ["compressor de imagens"],
  kind: "compress",
  island: () => import("../../components/tools/imagens/ImageCompress.tsx"),
});
