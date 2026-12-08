import { defineImagensTool } from "./define";

export const photoToSketch = defineImagensTool({
  slug: "photo-to-sketch",
  title: "Photo To Sketch",
  description: "Photo To Sketch no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["photo", "to", "sketch"],
  aliases: ["photo to sketch"],
  kind: "effect",
  effect: "sketch",
  island: () => import("../../components/tools/imagens/PhotoToSketch.tsx"),
});
