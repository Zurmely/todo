import { defineImagensTool } from "./define";

export const photoEditor = defineImagensTool({
  slug: "photo-editor",
  title: "Editor de fotos",
  description: "Corte, gire, filtre e exporte fotos em um editor integrado.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar"],
  aliases: ["editor de fotos"],
  kind: "photo-editor",
  island: () => import("../../components/tools/imagens/PhotoEditor.tsx"),
});
