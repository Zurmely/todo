import { defineImagensTool } from "./define";

export const signatureExtractor = defineImagensTool({
  slug: "signature-extractor",
  title: "Signature Extractor",
  description: "Isole assinaturas com fundo claro em PNG transparente.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["assinatura", "imagem"],
  aliases: ["signature extractor"],
  kind: "remove-bg",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});