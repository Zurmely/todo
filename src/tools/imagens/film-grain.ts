import { defineImagensTool } from "./define";

export const filmGrain = defineImagensTool({
  slug: "film-grain",
  title: "Film Grain",
  description: "Film Grain no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["film", "grain"],
  aliases: ["film grain"],
  kind: "effect",
  effect: "film-grain",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
