import { defineImagensTool } from "./define";

export const batchConvert = defineImagensTool({
  slug: "batch-convert",
  title: "Batch Convert",
  description: "Batch Convert no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["batch", "convert"],
  aliases: ["batch convert"],
  kind: "batch-convert",
  island: () => import("../../components/tools/imagens/BatchConvert.tsx"),
});
