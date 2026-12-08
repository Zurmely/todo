import { defineImagensTool } from "./define";

export const pngToJpg = defineImagensTool({
  slug: "png-to-jpg",
  title: "PNG para JPG",
  description: "PNG para JPG no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["png", "to", "jpg"],
  aliases: ["png para jpg"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
