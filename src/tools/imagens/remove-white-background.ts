import { defineImagensTool } from "./define";

export const removeWhiteBackground = defineImagensTool({
  slug: "remove-white-background",
  title: "Remover fundo branco",
  description: "Remove fundos brancos ou quase brancos para PNG transparente.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["remover fundo branco"],
  kind: "remove-bg",
  island: () => import("../../components/tools/imagens/RemoveWhiteBackground.tsx"),
});
