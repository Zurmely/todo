import { defineImagensTool } from "./define";

export const imageSplit = defineImagensTool({
  slug: "image-split",
  title: "Image Split",
  description: "Image Split no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "split"],
  aliases: ["image split"],
  kind: "split",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
