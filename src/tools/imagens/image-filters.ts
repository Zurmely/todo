import { defineImagensTool } from "./define";

export const imageFilters = defineImagensTool({
  slug: "image-filters",
  title: "Image Filters",
  description: "Aplique filtros prontos (sépia, nitidez, blur) em um só lugar.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image filters"],
  kind: "filters-hub",
  island: () => import("../../components/tools/imagens/ImageFilters.tsx"),
});
