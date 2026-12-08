import { defineImagensTool } from "./define";

export const backgroundGenerator = defineImagensTool({
  slug: "background-generator",
  title: "Gerador de fundos",
  description: "Crie fundos gradientes ou padrões para protótipos.",
  priority: "p2",
  featured: false,
  fileInput: false,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["gerador de fundos"],
  kind: "background",
  island: () => import("../../components/tools/imagens/BackgroundGenerator.tsx"),
});
