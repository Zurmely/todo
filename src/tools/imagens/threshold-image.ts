import { defineImagensTool } from "./define";

export const thresholdImage = defineImagensTool({
  slug: "threshold-image",
  title: "Threshold Image",
  description: "Threshold Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["threshold", "image"],
  aliases: ["threshold image"],
  kind: "effect",
  effect: "threshold",
  island: () => import("../../components/tools/imagens/ThresholdImage.tsx"),
});
