import { defineImagensTool } from "./define";

export const svgToPng = defineImagensTool({
  slug: "svg-to-png",
  title: "Svg To Png",
  description: "Svg To Png no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["svg", "to", "png"],
  aliases: ["svg to png"],
  kind: "convert",
  island: () => import("../../components/tools/imagens/SvgToPng.tsx"),
});
