import { defineImagensTool } from "./define";

export const hueShift = defineImagensTool({
  slug: "hue-shift",
  title: "Hue Shift",
  description: "Ajuste matiz, brilho e saturação da imagem no navegador.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["hue", "matiz", "imagem"],
  aliases: ["hue shift"],
  kind: "transform",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});