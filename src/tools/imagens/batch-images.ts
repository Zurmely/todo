import { defineImagensTool } from "./define";

export const batchImages = defineImagensTool({
  slug: "batch-images",
  title: "Batch Images",
  description: "Pipeline único para processar muitas imagens seguidas.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["batch images"],
  kind: "batch-images",
  island: () => import("../../components/tools/imagens/BatchImages.tsx"),
});
