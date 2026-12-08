import { defineImagensTool } from "./define";

export const exifRemover = defineImagensTool({
  slug: "exif-remover",
  title: "Remover EXIF",
  description: "Remover EXIF no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["exif", "remover"],
  aliases: ["remover exif"],
  kind: "remove-metadata",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
