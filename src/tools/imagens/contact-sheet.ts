import { defineImagensTool } from "./define";

export const contactSheet = defineImagensTool({
  slug: "contact-sheet",
  title: "Contact Sheet",
  description: "Contact Sheet no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["contact", "sheet"],
  aliases: ["contact sheet"],
  kind: "contact-sheet",
  island: () => import("../../components/tools/imagens/ContactSheet.tsx"),
});
