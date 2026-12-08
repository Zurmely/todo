import { defineImagensTool } from "./define";

export const noiseTextureGenerator = defineImagensTool({
  slug: "noise-texture-generator",
  title: "Noise Texture Generator",
  description: "Noise Texture Generator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: false,
  keywords: ["noise", "texture", "generator"],
  aliases: ["noise texture generator"],
  kind: "noise-texture",
  island: () => import("../../components/tools/imagens/NoiseTextureGenerator.tsx"),
});
