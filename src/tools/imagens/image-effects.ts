import { defineImagensTool } from "./define";

export const imageEffects = defineImagensTool({
  slug: "image-effects",
  title: "Image Effects",
  description: "Coleção de efeitos artísticos para experimentar visual.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image effects"],
  kind: "effects-hub",
  island: () => import("../../components/tools/imagens/ImageEffects.tsx"),
});
