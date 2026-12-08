import { defineImagensTool } from "./define";

export const gifMaker = defineImagensTool({
  slug: "gif-maker",
  title: "Criador de GIF",
  description: "Monte GIF animado a partir de quadros ou sequência.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["criador de gif"],
  kind: "gif-maker",
  island: () => import("../../components/tools/imagens/GifMaker.tsx"),
});
