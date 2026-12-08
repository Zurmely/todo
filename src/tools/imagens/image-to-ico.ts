import { defineImagensTool } from "./define";

export const imageToIco = defineImagensTool({
  slug: "image-to-ico",
  title: "Image To Ico",
  description: "Exporte ícones ICO ou favicon em múltiplos tamanhos.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["favicon","ícone","app","tamanhos"],
  aliases: ["image to ico"],
  kind: "ico",
  island: () => import("../../components/tools/imagens/ImageToIco.tsx"),
});
