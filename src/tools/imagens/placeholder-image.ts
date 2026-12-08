import { defineImagensTool } from "./define";

export const placeholderImage = defineImagensTool({
  slug: "placeholder-image",
  title: "Gerador de imagem placeholder",
  description: "Gerador de imagem placeholder no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: false,
  keywords: ["placeholder", "image"],
  aliases: ["gerador de imagem placeholder"],
  kind: "placeholder",
  island: () => import("../../components/tools/imagens/PlaceholderImage.tsx"),
});
