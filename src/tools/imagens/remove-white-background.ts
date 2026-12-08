import { defineImagensTool } from "./define";

export const removeWhiteBackground = defineImagensTool({
  slug: "remove-white-background",
  title: "Remover fundo branco",
  description: "Remover fundo branco no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["remove", "white", "background"],
  aliases: ["remover fundo branco"],
  kind: "remove-bg",
  island: () => import("../../components/tools/imagens/RemoveWhiteBackground.tsx"),
});
