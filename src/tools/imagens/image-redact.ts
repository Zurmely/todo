import { defineImagensTool } from "./define";

export const imageRedact = defineImagensTool({
  slug: "image-redact",
  title: "Image Redact",
  description: "Image Redact no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "redact"],
  aliases: ["image redact"],
  kind: "redact",
  island: () => import("../../components/tools/imagens/ImageRedact.tsx"),
});
