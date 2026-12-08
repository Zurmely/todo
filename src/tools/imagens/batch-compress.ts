import { defineImagensTool } from "./define";

export const batchCompress = defineImagensTool({
  slug: "batch-compress",
  title: "Batch Compress",
  description: "Batch Compress no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["batch", "compress"],
  aliases: ["batch compress"],
  kind: "batch-compress",
  island: () => import("../../components/tools/imagens/BatchCompress.tsx"),
});
