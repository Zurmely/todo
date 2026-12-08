import { defineImagensTool } from "./define";

export const sepiaFilter = defineImagensTool({
  slug: "sepia-filter",
  title: "Sepia Filter",
  description: "Tom sépia clássico para fotos com clima retrô.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["sepia filter"],
  kind: "effect",
  effect: "sepia",
  island: () => import("../../components/tools/imagens/SepiaFilter.tsx"),
});
