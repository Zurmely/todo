import { defineImagensTool } from "./define";

export const imageCrop = defineImagensTool({
  slug: "image-crop",
  title: "Recortar imagem",
  description: "Recortar imagem no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "crop"],
  aliases: ["recortar imagem"],
  kind: "crop",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
