import { defineImagensTool } from "./define";

export const hueShift = defineImagensTool({
  slug: "hue-shift",
  title: "Hue Shift",
  description: "Ajuste matiz, saturação, brilho e correção gama.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["hue shift"],
  kind: "transform",
  effect: "gamma",
  island: () => import("../../components/tools/imagens/HueShift.tsx"),
});
