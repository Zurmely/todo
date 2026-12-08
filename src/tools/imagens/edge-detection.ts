import { defineImagensTool } from "./define";

export const edgeDetection = defineImagensTool({
  slug: "edge-detection",
  title: "Edge Detection",
  description: "Destaca bordas e contornos para efeito gráfico.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["edge detection"],
  kind: "effect",
  effect: "edge",
  island: () => import("../../components/tools/imagens/EdgeDetection.tsx"),
});
