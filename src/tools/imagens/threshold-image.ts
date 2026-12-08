import { defineImagensTool } from "./define";

export const thresholdImage = defineImagensTool({
  slug: "threshold-image",
  title: "Threshold Image",
  description: "Binariza a imagem com limiar ajustável.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["threshold image"],
  kind: "effect",
  effect: "threshold",
  island: () => import("../../components/tools/imagens/ThresholdImage.tsx"),
});
