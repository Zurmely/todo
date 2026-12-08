import { defineImagensTool } from "./define";

export const removeBackground = defineImagensTool({
  slug: "remove-background",
  title: "Remover fundo",
  description: "Remove fundos sólidos ou próximos de uma cor escolhida.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["remover fundo"],
  kind: "remove-bg",
  island: () => import("../../components/tools/imagens/RemoveBackground.tsx"),
});
