import { defineImagensTool } from "./define";

export const batchCompress = defineImagensTool({
  slug: "batch-compress",
  title: "Batch Compress",
  description: "Comprima várias imagens com as mesmas configurações de uma vez.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["batch compress"],
  kind: "batch-compress",
  island: () => import("../../components/tools/imagens/BatchCompress.tsx"),
});
