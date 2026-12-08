import { defineImagensTool } from "./define";

export const colorBlindnessSimulator = defineImagensTool({
  slug: "color-blindness-simulator",
  title: "Color Blindness Simulator",
  description: "Simule daltonismo para revisar contraste acessível.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["color blindness simulator"],
  kind: "color-blindness",
  island: () => import("../../components/tools/imagens/ColorBlindnessSimulator.tsx"),
});
