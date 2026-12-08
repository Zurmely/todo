import { defineImagensTool } from "./define";

export const memeGenerator = defineImagensTool({
  slug: "meme-generator",
  title: "Meme Generator",
  description: "Adicione texto em imagens estilo meme, 100% local.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["meme", "imagem", "texto"],
  aliases: ["meme generator"],
  kind: "watermark",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});