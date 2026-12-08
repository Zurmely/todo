import { defineImagensTool } from "./define";

export const batchConvert = defineImagensTool({
  slug: "batch-convert",
  title: "Batch Convert",
  description: "Converta um lote inteiro para o mesmo formato de destino.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["batch convert"],
  kind: "batch-convert",
  island: () => import("../../components/tools/imagens/BatchConvert.tsx"),
});
