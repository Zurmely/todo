import { defineImagensTool } from "./define";

export const imageFlip = defineImagensTool({
  slug: "image-flip",
  title: "Espelhar imagem",
  description: "Espelhar imagem no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "flip"],
  aliases: ["espelhar imagem"],
  kind: "flip",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
