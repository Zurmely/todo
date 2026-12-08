import { defineImagensTool } from "./define";

export const pdfToImages = defineImagensTool({
  slug: "pdf-to-images",
  title: "PDF para imagens",
  description: "Extraia cada página do PDF como imagem PNG ou JPEG.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["pdf para imagens"],
  kind: "pdf-to-images",
  island: () => import("../../components/tools/imagens/PdfToImages.tsx"),
});
