import { defineImagensTool } from "./define";

export const jpgToWebp = defineImagensTool({
  slug: "jpg-to-webp",
  title: "JPG para WebP",
  description: "JPG para WebP no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["jpg", "to", "webp"],
  aliases: ["jpg para webp"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
