import { defineImagensTool } from "./define";

export const vignetteEffect = defineImagensTool({
  slug: "vignette-effect",
  title: "Vignette Effect",
  description: "Vignette Effect no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["vignette", "effect"],
  aliases: ["vignette effect"],
  kind: "effect",
  effect: "vignette",
  island: () => import("../../components/tools/imagens/VignetteEffect.tsx"),
});
