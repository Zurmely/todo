import { defineImagensTool } from "./define";

export const batchResize = defineImagensTool({
  slug: "batch-resize",
  title: "Batch Resize",
  description: "Batch Resize no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["batch", "resize"],
  aliases: ["batch resize"],
  kind: "batch-resize",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
