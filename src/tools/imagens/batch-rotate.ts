import { defineImagensTool } from "./define";

export const batchRotate = defineImagensTool({
  slug: "batch-rotate",
  title: "Batch Rotate",
  description: "Batch Rotate no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["batch", "rotate"],
  aliases: ["batch rotate"],
  kind: "batch-rotate",
  island: () => import("../../components/tools/imagens/BatchRotate.tsx"),
});
