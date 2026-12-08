import { defineImagensTool } from "./define";

export const exifViewer = defineImagensTool({
  slug: "exif-viewer",
  title: "Visualizador EXIF",
  description: "Exibe dados EXIF como câmera, data e coordenadas.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["visualizador exif"],
  kind: "exif-viewer",
  island: () => import("../../components/tools/imagens/ExifViewer.tsx"),
});
