import { defineImagensTool } from "./define";

export const memeGenerator = defineImagensTool({
  slug: "meme-generator",
  title: "Meme Generator",
  description: "Adicione legenda superior e inferior no estilo meme.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["legenda","logotipo","opacidade","texto"],
  aliases: ["meme generator"],
  kind: "watermark",
  island: () => import("../../components/tools/imagens/MemeGenerator.tsx"),
});
