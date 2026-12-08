import { defineImagensTool } from "./define";

export const halftoneGenerator = defineImagensTool({
  slug: "halftone-generator",
  title: "Halftone Generator",
  description: "Halftone Generator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["halftone", "generator"],
  aliases: ["halftone generator"],
  kind: "effect",
  effect: "halftone",
  island: () => import("../../components/tools/imagens/HalftoneGenerator.tsx"),
});
