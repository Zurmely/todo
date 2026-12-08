import { defineImagensTool } from "./define";

export const gammaCorrection = defineImagensTool({
  slug: "gamma-correction",
  title: "Gamma Correction",
  description: "Corrige gama e contraste com curva ajustável.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["gamma correction"],
  kind: "effect",
  effect: "gamma",
  island: () => import("../../components/tools/imagens/GammaCorrection.tsx"),
});
