import { defineImagensTool } from "./define";

export const halftoneGenerator = defineImagensTool({
  slug: "halftone-generator",
  title: "Halftone Generator",
  description: "Pontos meiotomos estilo impressão offset.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["halftone generator"],
  kind: "effect",
  effect: "halftone",
  island: () => import("../../components/tools/imagens/HalftoneGenerator.tsx"),
});
