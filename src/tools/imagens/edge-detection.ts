import { defineImagensTool } from "./define";

export const edgeDetection = defineImagensTool({
  slug: "edge-detection",
  title: "Edge Detection",
  description: "Edge Detection no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["edge", "detection"],
  aliases: ["edge detection"],
  kind: "effect",
  effect: "edge",
  island: () => import("../../components/tools/imagens/EdgeDetection.tsx"),
});
