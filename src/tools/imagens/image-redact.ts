import { defineImagensTool } from "./define";

export const imageRedact = defineImagensTool({
  slug: "image-redact",
  title: "Image Redact",
  description: "Cubra áreas sensíveis com tarjas antes de compartilhar.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image redact"],
  kind: "redact",
  island: () => import("../../components/tools/imagens/ImageRedact.tsx"),
});
