import { defineImagensTool } from "./define";

export const imageToBase64 = defineImagensTool({
  slug: "image-to-base64",
  title: "Imagem para Base64",
  description: "Imagem para Base64 no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "to", "base64"],
  aliases: ["imagem para base64"],
  kind: "base64",
  island: () => import("../../components/tools/imagens/ImageToBase64.tsx"),
});
