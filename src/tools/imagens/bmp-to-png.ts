import { defineImagensTool } from "./define";

export const bmpToPng = defineImagensTool({
  slug: "bmp-to-png",
  title: "Bmp To Png",
  description: "Converte entre formatos de imagem comuns.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["converter","exportar","transparência","qualidade"],
  aliases: ["bmp to png"],
  kind: "format-pair",
  island: () => import("../../components/tools/imagens/BmpToPng.tsx"),
});
