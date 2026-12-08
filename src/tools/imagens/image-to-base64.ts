import { defineImagensTool } from "./define";

export const imageToBase64 = defineImagensTool({
  slug: "image-to-base64",
  title: "Imagem para Base64",
  description: "Converta imagem em Base64 ou gere imagem a partir de um payload.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["editar","exportar","foto"],
  aliases: ["imagem para base64"],
  kind: "base64",
  island: () => import("../../components/tools/imagens/ImageToBase64.tsx"),
});
