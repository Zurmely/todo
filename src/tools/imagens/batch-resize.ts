import { defineImagensTool } from "./define";

export const batchResize = defineImagensTool({
  slug: "batch-resize",
  title: "Batch Resize",
  description: "Redimensione dezenas de arquivos para as mesmas dimensões.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["batch resize"],
  kind: "batch-resize",
  island: () => import("../../components/tools/imagens/BatchResize.tsx"),
});
