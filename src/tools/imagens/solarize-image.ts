import { defineImagensTool } from "./define";

export const solarizeImage = defineImagensTool({
  slug: "solarize-image",
  title: "Solarize Image",
  description: "Solarização parcial para highlights estilizados.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["solarize image"],
  kind: "effect",
  effect: "solarize",
  island: () => import("../../components/tools/imagens/SolarizeImage.tsx"),
});
