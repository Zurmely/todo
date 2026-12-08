import { defineImagensTool } from "./define";

export const embossImage = defineImagensTool({
  slug: "emboss-image",
  title: "Emboss Image",
  description: "Emboss Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["emboss", "image"],
  aliases: ["emboss image"],
  kind: "effect",
  effect: "emboss",
  island: () => import("../../components/tools/imagens/EmbossImage.tsx"),
});
