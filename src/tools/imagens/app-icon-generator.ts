import { defineImagensTool } from "./define";

export const appIconGenerator = defineImagensTool({
  slug: "app-icon-generator",
  title: "App Icon Generator",
  description: "Exporte ícones ICO ou favicon em múltiplos tamanhos.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["favicon","ícone","app","tamanhos"],
  aliases: ["app icon generator"],
  kind: "ico",
  island: () => import("../../components/tools/imagens/AppIconGenerator.tsx"),
});
