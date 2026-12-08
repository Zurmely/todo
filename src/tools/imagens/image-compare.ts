import { defineImagensTool } from "./define";

export const imageCompare = defineImagensTool({
  slug: "image-compare",
  title: "Image Compare",
  description: "Veja duas imagens sobrepostas ou lado a lado para comparar edições.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["image compare"],
  kind: "compare",
  island: () => import("../../components/tools/imagens/ImageCompare.tsx"),
});
