import { defineImagensTool } from "./define";

export const addTextToImage = defineImagensTool({
  slug: "add-text-to-image",
  title: "Adicionar texto na imagem",
  description: "Adicionar texto na imagem no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["add", "text", "to", "image"],
  aliases: ["adicionar texto na imagem"],
  kind: "watermark",
  island: () => import("../../components/tools/imagens/AddTextToImage.tsx"),
});
