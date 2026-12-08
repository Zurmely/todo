import { defineImagensTool } from "./define";

export const batchImages = defineImagensTool({
  slug: "batch-images",
  title: "Batch Images",
  description: "Batch Images no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["batch", "images"],
  aliases: ["batch images"],
  kind: "batch-images",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
