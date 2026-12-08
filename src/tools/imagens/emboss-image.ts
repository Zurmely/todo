import { defineImagensTool } from "./define";

export const embossImage = defineImagensTool({
  slug: "emboss-image",
  title: "Emboss Image",
  description: "Relevo simulado com luz lateral.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["emboss image"],
  kind: "effect",
  effect: "emboss",
  island: () => import("../../components/tools/imagens/EmbossImage.tsx"),
});
