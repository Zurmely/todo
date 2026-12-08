import { defineImagensTool } from "./define";

export const svgToPng = defineImagensTool({
  slug: "svg-to-png",
  title: "Svg To Png",
  description: "Escolha o formato de saída e exporte a imagem convertida.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["converter","formato","png","exportar"],
  aliases: ["svg to png"],
  kind: "convert",
  island: () => import("../../components/tools/imagens/SvgToPng.tsx"),
});
