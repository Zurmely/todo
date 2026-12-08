import { defineImagensTool } from "./define";

export const signatureExtractor = defineImagensTool({
  slug: "signature-extractor",
  title: "Signature Extractor",
  description: "Signature Extractor no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["signature", "extractor"],
  aliases: ["signature extractor"],
  kind: "remove-bg",
  island: () => import("../../components/tools/imagens/SignatureExtractor.tsx"),
});
