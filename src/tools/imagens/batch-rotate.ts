import { defineImagensTool } from "./define";

export const batchRotate = defineImagensTool({
  slug: "batch-rotate",
  title: "Batch Rotate",
  description: "Aplique a mesma rotação a um conjunto de imagens.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["batch rotate"],
  kind: "batch-rotate",
  island: () => import("../../components/tools/imagens/BatchRotate.tsx"),
});
