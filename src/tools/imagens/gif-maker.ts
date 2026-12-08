import { defineImagensTool } from "./define";

export const gifMaker = defineImagensTool({
  slug: "gif-maker",
  title: "Criador de GIF",
  description: "Criador de GIF no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["gif", "maker"],
  aliases: ["criador de gif"],
  kind: "gif-maker",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
