import { defineImagensTool } from "./define";

export const addTextToImage = defineImagensTool({
  slug: "add-text-to-image",
  title: "Adicionar texto na imagem",
  description: "Posicione texto com fonte, cor e opacidade sobre a imagem.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["legenda","logotipo","opacidade"],
  aliases: ["adicionar texto na imagem"],
  kind: "watermark",
  island: () => import("../../components/tools/imagens/AddTextToImage.tsx"),
});
