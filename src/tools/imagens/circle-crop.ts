import { defineImagensTool } from "./define";

export const circleCrop = defineImagensTool({
  slug: "circle-crop",
  title: "Circle Crop",
  description: "Recorte circular ideal para avatares e ícones.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["recortar","proporção","área","avatar"],
  aliases: ["circle crop"],
  kind: "crop",
  island: () => import("../../components/tools/imagens/CircleCrop.tsx"),
});
