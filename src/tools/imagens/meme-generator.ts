import { defineImagensTool } from "./define";

export const memeGenerator = defineImagensTool({
  slug: "meme-generator",
  title: "Meme Generator",
  description: "Meme Generator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["meme", "generator"],
  aliases: ["meme generator"],
  kind: "watermark",
  island: () => import("../../components/tools/imagens/MemeGenerator.tsx"),
});
