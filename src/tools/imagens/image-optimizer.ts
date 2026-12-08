import { defineImagensTool } from "./define";

export const imageOptimizer = defineImagensTool({
  slug: "image-optimizer",
  title: "Image Optimizer",
  description: "Image Optimizer no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "optimizer"],
  aliases: ["image optimizer"],
  kind: "optimizer",
  island: () => import("../../components/tools/imagens/ImageOptimizer.tsx"),
});
