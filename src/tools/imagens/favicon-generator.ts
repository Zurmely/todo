import { defineImagensTool } from "./define";

export const faviconGenerator = defineImagensTool({
  slug: "favicon-generator",
  title: "Favicon Generator",
  description: "Exporte ícones ICO ou favicon em múltiplos tamanhos.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["ícone","app","tamanhos"],
  aliases: ["favicon generator"],
  kind: "ico",
  island: () => import("../../components/tools/imagens/FaviconGenerator.tsx"),
});
