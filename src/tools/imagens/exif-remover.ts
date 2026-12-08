import { defineImagensTool } from "./define";

export const exifRemover = defineImagensTool({
  slug: "exif-remover",
  title: "Remover EXIF",
  description: "Remove EXIF e outros metadados antes de publicar.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["remover exif"],
  kind: "remove-metadata",
  island: () => import("../../components/tools/imagens/ExifRemover.tsx"),
});
