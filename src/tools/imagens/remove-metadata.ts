import { defineImagensTool } from "./define";

export const removeMetadata = defineImagensTool({
  slug: "remove-metadata",
  title: "Remover metadados",
  description: "Remove EXIF e outros metadados antes de publicar.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["remover metadados"],
  kind: "remove-metadata",
  island: () => import("../../components/tools/imagens/RemoveMetadata.tsx"),
});
