import { defineImagensTool } from "./define";

export const imageRotate = defineImagensTool({
  slug: "image-rotate",
  title: "Girar imagem",
  description: "Gire a imagem em 90° ou ângulo livre e baixe o resultado.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["editar","exportar","foto"],
  aliases: ["girar imagem"],
  kind: "rotate",
  island: () => import("../../components/tools/imagens/ImageRotate.tsx"),
});
