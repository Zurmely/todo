import { defineImagensTool } from "./define";

export const appIconGenerator = defineImagensTool({
  slug: "app-icon-generator",
  title: "App Icon Generator",
  description: "App Icon Generator no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["app", "icon", "generator"],
  aliases: ["app icon generator"],
  kind: "ico",
  island: () => import("../../components/tools/imagens/AppIconGenerator.tsx"),
});
