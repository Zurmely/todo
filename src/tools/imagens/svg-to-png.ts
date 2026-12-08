import { defineImagensTool } from "./define";

export const svgToPng = defineImagensTool({
  slug: "svg-to-png",
  title: "SVG to PNG",
  description: "Renderize SVG em PNG no canvas, sem upload.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["svg", "png", "converter"],
  aliases: ["svg to png"],
  kind: "convert",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});