import { defineImagensTool } from "./define";

export const sharpenImage = defineImagensTool({
  slug: "sharpen-image",
  title: "Sharpen Image",
  description: "Sharpen Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["sharpen", "image"],
  aliases: ["sharpen image"],
  kind: "effect",
  effect: "sharpen",
  island: () => import("../../components/tools/imagens/SharpenImage.tsx"),
});
