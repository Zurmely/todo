import { defineImagensTool } from "./define";

export const vignetteEffect = defineImagensTool({
  slug: "vignette-effect",
  title: "Vignette Effect",
  description: "Escurece bordas para foco no centro.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["vignette effect"],
  kind: "effect",
  effect: "vignette",
  island: () => import("../../components/tools/imagens/VignetteEffect.tsx"),
});
