import { defineImagensTool } from "./define";

export const sharpenImage = defineImagensTool({
  slug: "sharpen-image",
  title: "Sharpen Image",
  description: "Realça nitidez em detalhes finos.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["sharpen image"],
  kind: "effect",
  effect: "sharpen",
  island: () => import("../../components/tools/imagens/SharpenImage.tsx"),
});
