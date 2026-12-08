import { defineImagensTool } from "./define";

export const batchCrop = defineImagensTool({
  slug: "batch-crop",
  title: "Batch Crop",
  description: "Recorte em lote usando a mesma proporção ou área relativa.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["batch crop"],
  kind: "batch-crop",
  island: () => import("../../components/tools/imagens/BatchCrop.tsx"),
});
