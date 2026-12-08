import { defineImagensTool } from "./define";

export const faviconGenerator = defineImagensTool({
  slug: "favicon-generator",
  title: "Favicon Generator",
  description: "Favicon Generator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["favicon", "generator"],
  aliases: ["favicon generator"],
  kind: "ico",
  island: () => import("../../components/tools/imagens/FaviconGenerator.tsx"),
});
