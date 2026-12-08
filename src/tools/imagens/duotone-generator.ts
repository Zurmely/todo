import { defineImagensTool } from "./define";

export const duotoneGenerator = defineImagensTool({
  slug: "duotone-generator",
  title: "Duotone Generator",
  description: "Combina duas cores em degradê sobre a foto.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["duotone generator"],
  kind: "effect",
  effect: "duotone",
  island: () => import("../../components/tools/imagens/DuotoneGenerator.tsx"),
});
