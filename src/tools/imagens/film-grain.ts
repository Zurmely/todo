import { defineImagensTool } from "./define";

export const filmGrain = defineImagensTool({
  slug: "film-grain",
  title: "Film Grain",
  description: "Adiciona granulação de filme analógico.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["film grain"],
  kind: "effect",
  effect: "film-grain",
  island: () => import("../../components/tools/imagens/FilmGrain.tsx"),
});
