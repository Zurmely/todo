import { defineImagensTool } from "./define";

export const imageRotate = defineImagensTool({
  slug: "image-rotate",
  title: "Girar imagem",
  description: "Girar imagem no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "rotate"],
  aliases: ["girar imagem"],
  kind: "rotate",
  island: () => import("../../components/tools/imagens/ImageRotate.tsx"),
});
