import { defineImagensTool } from "./define";

export const roundedCorners = defineImagensTool({
  slug: "rounded-corners",
  title: "Rounded Corners",
  description: "Arredonde cantos com raio suave e exporte PNG.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["rounded corners"],
  kind: "rounded",
  island: () => import("../../components/tools/imagens/RoundedCorners.tsx"),
});
