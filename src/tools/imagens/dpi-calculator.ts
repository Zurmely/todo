import { defineImagensTool } from "./define";

export const dpiCalculator = defineImagensTool({
  slug: "dpi-calculator",
  title: "Dpi Calculator",
  description: "Calcula pixels, DPI e tamanho físico para impressão.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["dpi calculator"],
  kind: "dimensions",
  island: () => import("../../components/tools/imagens/DpiCalculator.tsx"),
});
