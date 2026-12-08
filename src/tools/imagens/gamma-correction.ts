import { defineImagensTool } from "./define";

export const gammaCorrection = defineImagensTool({
  slug: "gamma-correction",
  title: "Gamma Correction",
  description: "Gamma Correction no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["gamma", "correction"],
  aliases: ["gamma correction"],
  kind: "effect",
  effect: "gamma",
  island: () => import("../../components/tools/imagens/GammaCorrection.tsx"),
});
