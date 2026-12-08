import { defineImagensTool } from "./define";

export const noiseTextureGenerator = defineImagensTool({
  slug: "noise-texture-generator",
  title: "Noise Texture Generator",
  description: "Gere textura de ruído para fundos e máscaras.",
  priority: "p2",
  featured: false,
  fileInput: false,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["noise texture generator"],
  kind: "noise-texture",
  island: () => import("../../components/tools/imagens/NoiseTextureGenerator.tsx"),
});
