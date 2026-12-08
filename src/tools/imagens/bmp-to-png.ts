import { defineImagensTool } from "./define";

export const bmpToPng = defineImagensTool({
  slug: "bmp-to-png",
  title: "Bmp To Png",
  description: "Bmp To Png no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["bmp", "to", "png"],
  aliases: ["bmp to png"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
