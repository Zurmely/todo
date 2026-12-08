import { defineImagensTool } from "./define";

export const imagesToPdf = defineImagensTool({
  slug: "images-to-pdf",
  title: "Imagens para PDF",
  description: "Imagens para PDF no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["images", "to", "pdf"],
  aliases: ["imagens para pdf"],
  kind: "images-to-pdf",
  island: () => import("../../components/tools/imagens/ImagesToPdf.tsx"),
});
