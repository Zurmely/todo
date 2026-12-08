import { defineImagensTool } from "./define";

export const circleCrop = defineImagensTool({
  slug: "circle-crop",
  title: "Circle Crop",
  description: "Circle Crop no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["circle", "crop"],
  aliases: ["circle crop"],
  kind: "crop",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
