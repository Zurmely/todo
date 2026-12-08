import { defineImagensTool } from "./define";

export const gifToPng = defineImagensTool({
  slug: "gif-to-png",
  title: "Gif To Png",
  description: "Gif To Png no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["gif", "to", "png"],
  aliases: ["gif to png"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
