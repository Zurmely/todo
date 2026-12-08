import { defineImagensTool } from "./define";

export const imageMetadata = defineImagensTool({
  slug: "image-metadata",
  title: "Metadados da imagem",
  description: "Metadados da imagem no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "metadata"],
  aliases: ["metadados da imagem"],
  kind: "metadata",
  island: () => import("../../components/tools/imagens/ImageMetadata.tsx"),
});
