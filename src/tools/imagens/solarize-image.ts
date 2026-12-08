import { defineImagensTool } from "./define";

export const solarizeImage = defineImagensTool({
  slug: "solarize-image",
  title: "Solarize Image",
  description: "Solarize Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["solarize", "image"],
  aliases: ["solarize image"],
  kind: "effect",
  effect: "solarize",
  island: () => import("../../components/tools/imagens/SolarizeImage.tsx"),
});
