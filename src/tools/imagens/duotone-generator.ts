import { defineImagensTool } from "./define";

export const duotoneGenerator = defineImagensTool({
  slug: "duotone-generator",
  title: "Duotone Generator",
  description: "Duotone Generator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["duotone", "generator"],
  aliases: ["duotone generator"],
  kind: "effect",
  effect: "duotone",
  island: () => import("../../components/tools/imagens/DuotoneGenerator.tsx"),
});
