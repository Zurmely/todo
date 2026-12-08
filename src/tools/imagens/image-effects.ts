import { defineImagensTool } from "./define";

export const imageEffects = defineImagensTool({
  slug: "image-effects",
  title: "Image Effects",
  description: "Image Effects no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "effects"],
  aliases: ["image effects"],
  kind: "effects-hub",
  island: () => import("../../components/tools/imagens/ImageEffects.tsx"),
});
