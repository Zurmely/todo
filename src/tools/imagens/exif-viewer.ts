import { defineImagensTool } from "./define";

export const exifViewer = defineImagensTool({
  slug: "exif-viewer",
  title: "Visualizador EXIF",
  description: "Visualizador EXIF no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["exif", "viewer"],
  aliases: ["visualizador exif"],
  kind: "exif-viewer",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
