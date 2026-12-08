import { defineImagensTool } from "./define";

export const colorBlindnessSimulator = defineImagensTool({
  slug: "color-blindness-simulator",
  title: "Color Blindness Simulator",
  description: "Color Blindness Simulator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["color", "blindness", "simulator"],
  aliases: ["color blindness simulator"],
  kind: "color-blindness",
  island: () => import("../../components/tools/imagens/ColorBlindnessSimulator.tsx"),
});
