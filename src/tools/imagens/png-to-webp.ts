import { defineImagensTool } from "./define";

export const pngToWebp = defineImagensTool({
  slug: "png-to-webp",
  title: "PNG para WebP",
  description: "PNG para WebP no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["png", "to", "webp"],
  aliases: ["png para webp"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
