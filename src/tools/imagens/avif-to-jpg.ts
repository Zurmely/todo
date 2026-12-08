import { defineImagensTool } from "./define";

export const avifToJpg = defineImagensTool({
  slug: "avif-to-jpg",
  title: "AVIF para JPG",
  description: "AVIF para JPG no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["avif", "to", "jpg"],
  aliases: ["avif para jpg"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
