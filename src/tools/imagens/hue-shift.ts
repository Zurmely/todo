import { defineImagensTool } from "./define";

export const hueShift = defineImagensTool({
  slug: "hue-shift",
  title: "Hue Shift",
  description: "Hue Shift no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["hue", "shift"],
  aliases: ["hue shift"],
  kind: "transform",
  effect: "gamma",
  island: () => import("../../components/tools/imagens/HueShift.tsx"),
});
