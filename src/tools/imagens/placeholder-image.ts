import { defineImagensTool } from "./define";

export const placeholderImage = defineImagensTool({
  slug: "placeholder-image",
  title: "Gerador de imagem placeholder",
  description: "Gere imagens placeholder com tamanho e cor personalizados.",
  priority: "p2",
  featured: false,
  fileInput: false,
  keywords: ["editar","exportar","foto"],
  aliases: ["gerador de imagem placeholder"],
  kind: "placeholder",
  island: () => import("../../components/tools/imagens/PlaceholderImage.tsx"),
});
