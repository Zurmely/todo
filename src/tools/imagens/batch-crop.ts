import { defineImagensTool } from "./define";

export const batchCrop = defineImagensTool({
  slug: "batch-crop",
  title: "Batch Crop",
  description: "Batch Crop no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["batch", "crop"],
  aliases: ["batch crop"],
  kind: "batch-crop",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
