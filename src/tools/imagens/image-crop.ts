import { defineImagensTool } from "./define";

export const imageCrop = defineImagensTool({
  slug: "image-crop",
  title: "Recortar imagem",
  description: "Selecione a área útil e exporte o recorte sem perder resolução desnecessária.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["proporção","área","avatar"],
  aliases: ["recortar imagem"],
  kind: "crop",
  island: () => import("../../components/tools/imagens/ImageCrop.tsx"),
});
