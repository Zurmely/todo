import { defineImagensTool } from "./define";

export const webpToPng = defineImagensTool({
  slug: "webp-to-png",
  title: "WebP para PNG",
  description: "WebP para PNG no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["webp", "to", "png"],
  aliases: ["webp para png"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
