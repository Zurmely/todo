import { defineImagensTool } from "./define";

export const imagesToPdf = defineImagensTool({
  slug: "images-to-pdf",
  title: "Imagens para PDF",
  description: "Monte um PDF com as imagens na ordem que você definir.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["imagens para pdf"],
  kind: "images-to-pdf",
  island: () => import("../../components/tools/imagens/ImagesToPdf.tsx"),
});
