import { defineImagensTool } from "./define";

export const pdfToImages = defineImagensTool({
  slug: "pdf-to-images",
  title: "PDF para imagens",
  description: "PDF para imagens no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["pdf", "to", "images"],
  aliases: ["pdf para imagens"],
  kind: "pdf-to-images",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
