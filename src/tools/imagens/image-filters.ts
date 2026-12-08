import { defineImagensTool } from "./define";

export const imageFilters = defineImagensTool({
  slug: "image-filters",
  title: "Image Filters",
  description: "Image Filters no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "filters"],
  aliases: ["image filters"],
  kind: "filters-hub",
  island: () => import("../../components/tools/imagens/ImageFilters.tsx"),
});
