import { defineImagensTool } from "./define";

export const phoneMockup = defineImagensTool({
  slug: "phone-mockup",
  title: "Phone Mockup",
  description: "Mostre telas dentro de mockup de smartphone.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["phone mockup"],
  kind: "mockup-phone",
  island: () => import("../../components/tools/imagens/PhoneMockup.tsx"),
});
