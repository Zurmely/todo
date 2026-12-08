import { defineImagensTool } from "./define";

export const signatureExtractor = defineImagensTool({
  slug: "signature-extractor",
  title: "Signature Extractor",
  description: "Isola assinatura escaneada removendo fundo claro.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["signature extractor"],
  kind: "remove-bg",
  island: () => import("../../components/tools/imagens/SignatureExtractor.tsx"),
});
