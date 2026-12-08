import { defineImagensTool } from "./define";

export const photoToSketch = defineImagensTool({
  slug: "photo-to-sketch",
  title: "Photo To Sketch",
  description: "Simula desenho a lápis a partir da foto.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["photo to sketch"],
  kind: "effect",
  effect: "sketch",
  island: () => import("../../components/tools/imagens/PhotoToSketch.tsx"),
});
