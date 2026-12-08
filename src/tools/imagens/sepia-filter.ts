import { defineImagensTool } from "./define";

export const sepiaFilter = defineImagensTool({
  slug: "sepia-filter",
  title: "Sepia Filter",
  description: "Sepia Filter no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["sepia", "filter"],
  aliases: ["sepia filter"],
  kind: "effect",
  effect: "sepia",
  island: () => import("../../components/tools/imagens/SepiaFilter.tsx"),
});
