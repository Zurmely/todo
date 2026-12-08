import { defineImagensTool } from "./define";

export const removeBackground = defineImagensTool({
  slug: "remove-background",
  title: "Remover fundo",
  description: "Remover fundo no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["remove", "background"],
  aliases: ["remover fundo"],
  kind: "remove-bg",
  island: () => import("../../components/tools/imagens/RemoveBackground.tsx"),
});
