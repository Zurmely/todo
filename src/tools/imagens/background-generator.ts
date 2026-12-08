import { defineImagensTool } from "./define";

export const backgroundGenerator = defineImagensTool({
  slug: "background-generator",
  title: "Gerador de fundos",
  description: "Gerador de fundos no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: false,
  keywords: ["background", "generator"],
  aliases: ["gerador de fundos"],
  kind: "background",
  island: () => import("../../components/tools/imagens/BackgroundGenerator.tsx"),
});
