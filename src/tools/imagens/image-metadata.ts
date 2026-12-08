import { defineImagensTool } from "./define";

export const imageMetadata = defineImagensTool({
  slug: "image-metadata",
  title: "Metadados da imagem",
  description: "Leia dimensões, formato e metadados embutidos do arquivo.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["exif","câmera","dimensões"],
  aliases: ["metadados da imagem"],
  kind: "metadata",
  island: () => import("../../components/tools/imagens/ImageMetadata.tsx"),
});
