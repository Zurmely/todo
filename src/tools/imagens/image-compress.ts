import { defineImagensTool } from "./define";

export const imageCompress = defineImagensTool({
  slug: "image-compress",
  title: "Compressor de imagens",
  description: "Reduza peso ajustando qualidade e formato de saída.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["compressão","qualidade","webp","jpeg"],
  aliases: ["compressor de imagens"],
  kind: "compress",
  island: () => import("../../components/tools/imagens/ImageCompress.tsx"),
});
