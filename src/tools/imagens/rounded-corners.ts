import { defineImagensTool } from "./define";

export const roundedCorners = defineImagensTool({
  slug: "rounded-corners",
  title: "Rounded Corners",
  description: "Rounded Corners no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["rounded", "corners"],
  aliases: ["rounded corners"],
  kind: "rounded",
  island: () => import("../../components/tools/imagens/RoundedCorners.tsx"),
});
