import { defineImagensTool } from "./define";

export const contactSheet = defineImagensTool({
  slug: "contact-sheet",
  title: "Contact Sheet",
  description: "Monte folha de contato com miniaturas numeradas.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["contact sheet"],
  kind: "contact-sheet",
  island: () => import("../../components/tools/imagens/ContactSheet.tsx"),
});
