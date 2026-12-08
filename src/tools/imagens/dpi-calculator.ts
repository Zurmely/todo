import { defineImagensTool } from "./define";

export const dpiCalculator = defineImagensTool({
  slug: "dpi-calculator",
  title: "Dpi Calculator",
  description: "Dpi Calculator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["dpi", "calculator"],
  aliases: ["dpi calculator"],
  kind: "dimensions",
  island: () => import("../../components/tools/imagens/DpiCalculator.tsx"),
});
