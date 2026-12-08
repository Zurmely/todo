import { defineImagensTool } from "./define";

export const webpToJpg = defineImagensTool({
  slug: "webp-to-jpg",
  title: "WebP para JPG",
  description: "WebP para JPG no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["webp", "to", "jpg"],
  aliases: ["webp para jpg"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
