import { defineImagensTool } from "./define";

export const avifToPng = defineImagensTool({
  slug: "avif-to-png",
  title: "AVIF para PNG",
  description: "AVIF para PNG no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["avif", "to", "png"],
  aliases: ["avif para png"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
