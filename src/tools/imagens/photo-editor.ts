import { defineImagensTool } from "./define";

export const photoEditor = defineImagensTool({
  slug: "photo-editor",
  title: "Editor de fotos",
  description: "Editor de fotos no navegador. Nada é enviado a um servidor.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["photo", "editor"],
  aliases: ["editor de fotos"],
  kind: "photo-editor",
  island: () => import("../../components/tools/imagens/PhotoEditor.tsx"),
});
